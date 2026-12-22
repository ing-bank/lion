# test-runner-sr

Web Test Runner plugin and commands for testing what a screen reader speaks, via
[Guidepup](https://www.guidepup.dev/). Private tooling: it exists to run the Lion
screen reader test flow, not to be published yet.

## Why this exists

About 15 years ago it was normal not to write unit tests for frontend code: a manual tester clicked
through all functionality before a release. In a frontend optimised for continuous delivery that is
unthinkable. Screen reader output is still in that era - it is hand-checked on the components
somebody happens to work on, so regressions reach the users who depend on it most.

This flow moves that check into the pipeline. The spoken output of a **real NVDA** (windows) and a
**real VoiceOver** (macos) becomes an assertion, one file per component, and both readers are
blocking gates; `virtual` stays for the fast local loop. What it found on its first component:
while typing, `<lion-input-iban>` is announced unformatted and **not** invalid (by design, no
nagging halfway through an IBAN), and on commit the invalid state plus the message are what a user
hears. Both are pinned now.

An empty spoken phrase log is a hard failure, never a pass.

## What the flow looks like

A component gets one screen reader test file next to its other tests:

```
packages/ui/components/input-iban/test/lion-input-iban.sr.test.js
```

It is a normal Web Test Runner test file (`describe`, `it`, `fixture`), with the
expectations written inline in the test:

```js
import { expect, fixture } from '@open-wc/testing';
import { html } from 'lit';
import sr, { contains, exact } from 'test-runner-sr/commands.js';
import '@lion/ui/define/lion-input-iban.js';

describe('<lion-input-iban> screen reader', () => {
  before(async () => {
    await sr.initialize();
  });

  after(async () => {
    await sr.stop();
  });

  beforeEach(async () => {
    await sr.reset();
  });

  it('announces the empty state', async () => {
    await fixture(html`
      <lion-input-iban>
        <label slot="label">IBAN</label>
      </lion-input-iban>
    `);
    await sr.focus('lion-input-iban'); // real readers follow OS focus
    await sr.next(); // the virtual reader walks its own cursor
    await sr.expect({
      virtual: contains('textbox, IBAN, not disabled, not invalid'),
      // what each real reader actually said in CI
      nvda: contains('blank'),
      voiceover: contains('IBAN edit text'),
    });
  });
});
```

Rules the flow enforces:

- An expectation has to describe **every** reader (`virtual`, `nvda`, `voiceover`).
  `virtual` keeps the suite runnable on any machine; `nvda` and `voiceover` are
  what CI blocks on.
- `--virtual` is refused when `CI` is set, so a virtual run can never pass as the
  real check.
- Input goes through the screen reader (`sr.press`, `sr.type`, `sr.next`). Setting
  a DOM property talks to the component but not to NVDA or VoiceOver, which only
  speak what their own keyboard input produced.
- Waiting is `sr.waitFor(phrase)`, never a fixed sleep.
- Phrases are compared with runs of whitespace collapsed and empty entries
  dropped: readers pad their announcements (`"IBAN, edit, "` for NVDA) and
  guidepup's log can carry an empty phrase for "nothing said". Padding is not
  meaning, so the written expectation carries the words only.
- There is no update mode. A run passes or fails like any other test; on a
  mismatch the failure output shows the expected and heard phrase log, and the
  developer updates the expectation in the test.

## Running it

```bash
npm run test:sr                        # local, virtual reader (any OS)
npm run test:sr -- --files "packages/ui/components/input-iban/test/*.sr.test.js"
npm run test:sr -- --nvda              # windows + NVDA
npm run test:sr -- --voiceover         # macOS + VoiceOver
```

CI runs `--nvda` on `windows-latest` and `--voiceover` on `macos-15`, both with
`guidepup/setup-action`, and both are required. A real reader reads the focused OS
window, so those runs launch a non headless browser with
`__experimentalWindowFocus__`.

## The virtual reader fix for live regions in shadow roots

The virtual reader has to announce live regions that live inside a shadow root, which is where
Lion renders validation messages. Upstream misses them in three coupled places:

- the mutation observer is rooted at the container subtree, so a shadow root is never observed -
  and a shadow root attached after the reader started is missed entirely;
- `getElementFromNode` is `isElement(node) ? node : node.parentElement`, and a mutation whose
  target is a `ShadowRoot` has no `parentElement`, so the target resolves to `undefined`;
- `getLiveRegionAttributes` walks up with `parentElement` only, so it cannot reach the
  `aria-live` attribute on a shadow root's host element.

Measured on `<lion-input-iban>`: without the fix the virtual reader says nothing about
`Please enter a valid IBAN`; with it the announcement is in its phrase log. The assertions on the
invalid _state_ hold either way, which is how the flow shipped before this was pinned.

This used to be `patches/@guidepup+virtual-screen-reader+0.33.0.patch` - a diff against 0.33.0's
browser bundle (three small edits, ~400 KB of minified file) that the root `postinstall` applied
to `node_modules` with `patch-package --error-on-fail`. The flow serves that bundle itself now:
`screenreaderPlugin` answers the request with the healed bundle
(`packages-node/test-runner-sr/src/virtualReaderBundle.js`). The fix therefore lives in the
package that needs it - no patch file, no postinstall step for it, and the same three edits fail
loudly inside the run when the bundle changes shape instead of leaving a stale patch that
`patch-package` still reports as applied.

**Revisit on every upgrade of `@guidepup/virtual-screen-reader`**: the anchors are minified code,
so an upgrade that moves them fails the virtual run with the anchor and the file to edit. The fix
should be dropped as soon as the same behaviour lands upstream.

## Failure output

```
screen reader "nvda" did not speak what the test expects (mode: exact)

expected (4 phrases):
    [0] "IBAN"
    [1] "edit"
    [2] "NL17 INGB 0002 8226 08"
    [3] "empty"

heard (5 phrases):
    [0] "IBAN"
    [1] "edit"
    [2] "NL17 INGB 0002822608"
    [3] "empty"
    [4] "invalid"

first divergence at index 2:
    expected: "NL17 INGB 0002 8226 08"
    heard:    "NL17 INGB 0002822608"
```

The reporter prints the transcripts of a whole test file, including the runs that
passed.

## Scoping a run to a file list

`--files` takes **one pattern per flag**:

```sh
npm run test:sr -- --voiceover --files packages/ui/components/dialog/test/lion-dialog.sr.test.js \
                            --files packages/ui/components/tooltip/test/lion-tooltip.sr.test.js
```

A space-separated list inside one `--files` is a single pattern, and a pattern that matches nothing
fails the run with "Could not find any test files" - passing the list unquoted (or looping as above)
is what works, which is also what the screen reader workflow does with the change graph's output.

## Two things a real reader needs

Both came out of CI runs, not out of theory:

- **A wait asks again.** VoiceOver can spend the announcement that follows a focus change on its
  help banner ("You are currently on a text field, inside of web content. …") instead of on the item,
  and then go quiet. The test then waits out its timeout for a line the reader is not going to say
  without another interaction. `sr.waitFor` therefore re-asks for the current item every 4 seconds
  while it is still waiting - out of the same 15s budget, so the command still answers inside the 20s
  the browser allows. For NVDA (which has no such command) it is a no-op.
- **A file warms the reader up.** `sr.initialize()` runs a warm-up command after starting the reader
  (VoiceOver only): it asks for the current item once, with its own time budget, so a file's first
  assertion does not pay for the cold start and for the announcement above. The phrases this produces
  are cleared by the first `sr.reset()` of the file, like any other.

## Why a screen reader test, and not a snapshot

Four layers sit between the markup and the user, and only the last one can answer the question we care about.

![Four layers from the DOM to what a screen reader says, with the AOM-to-speech connection marked as the last missing step](./docs/sr-test-layers.svg)

1. **DOM - what we write.** Static analysis (`expect(el).to.be.accessible()`, axe) reads this layer and stops
   here: it can prove that a name, role or state is _exposed_, never what is _heard_.
2. **ARIA + APG - the ideal.** A reader that supported every attribute would announce what the pattern
   promises. The APG is explicit that this is the ideal and not a guarantee: its example pages "provide,
   when available, a summary of assistive technology support of the ARIA used in those examples"
   ([APG, About](https://www.w3.org/WAI/ARIA/apg/about/)).
3. **AOM snapshot - closer.** The browser's accessibility tree shows that the DOM to AOM translation went
   through (`controls: [panel]`, `expanded: false`), which is a real step closer than reading the DOM - but
   it only proves that translation in _that_ browser and engine.
4. **Screen reader - the truth.** AOM to speech is the last step, and nothing below it can stand in for it.

`aria-controls` is the worked example, and it is worth saying out loud how bad it is: the spec defines it,
the APG's patterns use it, Chromium exposes it in the AOM, and of the tested browser/AT combinations at
[a11ysupport.io](https://a11ysupport.io/tech/aria/aria-controls_attribute) JAWS, NVDA, Narrator, Orca and
VoiceOver convey its _presence_ as **none**; only JAWS offers a command to jump to the controlled element -
and the JAWS setting that could speak the attribute was removed in JAWS 2020. The project's own note: "Most
screen readers either do not support this attribute or the setting to convey the presence is turned off by
default."

Our own runs show the same gap from the other side: the **virtual** reader models the spec rather than a
product and announces "1 control" for the combobox, while **NVDA** announced only "blank" and nothing about
what the button controls. The W3C's [ARIA-AT](https://aria-at.w3.org/) project exists for exactly this last
layer, and it is why the assertions in this flow are hand-written per real reader.

## What gets a screen reader test, and what does not

A screen reader test costs a real-reader CI round (minutes, on two runners), so it earns its place only
when the assertion is about what a user _hears_ and that cannot be derived from the DOM:

- a control the user operates, where the announcement **is** the API: name, role, state, position in a
  set (`button`, `checkbox-group`, `combobox`, `dialog`, `input`, `input-iban`, `listbox`, `radio-group`,
  `select`, `select-rich`, `switch`, `textarea`, `tooltip`);
- the wording a reader produces, keyed per reader where they differ (NVDA names the value, VoiceOver the
  label), with `containsLike()` for phrases where politeness or a verb is decoration around the point.

### Where the chain breaks - real examples, with sources

The diagram shows three flows through the same four layers. Each break has real cases behind it:

#### Between the DOM and the AOM - the browser never passes it on

- `aria-label` or `aria-labelledby` on a **generic** element (`<div>`, `<span>`): there is no role for the
  name to attach to, so there is nothing to announce - in VoiceOver on iOS, JAWS and Narrator in Chrome, and
  TalkBack in Firefox ([Matuzovic, _Don't put aria-label on generic elements like
  divs_](https://www.matuzo.at/blog/2026/aria-label-generic-elements)).
- `aria-describedby` (or `aria-labelledby`) pointing at an element with `display: none`: the browser excludes
  hidden nodes when it computes a name or description, so the description simply does not exist ([Stack
  Overflow: aria-describedby not working with role=listitem on Safari with
  VoiceOver](https://stackoverflow.com/questions/78544306/)).
- Note how both of these are _invisible_ to a static check: valid attribute, valid id, correct pattern.

#### Between the AOM and speech - the browser exposes it, the reader ignores it

- `aria-controls`: in the tested combinations at [a11ysupport.io](https://a11ysupport.io/tech/aria/aria-controls_attribute)
  JAWS, NVDA, Narrator, Orca and VoiceOver convey its presence as **none**, and only JAWS can jump to the
  controlled element (the JAWS setting that could speak the attribute went away in JAWS 2020).
- `aria-errormessage`: the tested combinations are "supported" for JAWS in Chrome/Edge and NVDA in Chrome,
  and **none** for JAWS in Firefox, Narrator in Edge, NVDA in Edge and VoiceOver on macOS
  ([a11ysupport.io](https://a11ysupport.io/tech/aria/aria-errormessage_attribute)) - i.e. an error can be
  announced or silently missed depending on the pair, while the markup is identical.
- `aria-activedescendant`: in the APG's own editable-combobox example, VoiceOver on macOS fails to convey
  the referenced element as active ([a11ysupport.io test of that APG
  example](https://a11ysupport.io/tests/apg__aria-1-2-combobox-with-list-autocomplete-example)).
- `aria-sort` on a sortable column: partial at best, and no known support in Orca or TalkBack
  ([a11ysupport.io](https://a11ysupport.io/tech/aria/aria-sort_attribute)).
- A quirk rather than a gap: WebKit has a bug where VoiceOver does not announce "expanded" or "collapsed"
  when `aria-expanded` is _toggled_ between true and false - the initial state is fine, the change is not
  ([TetraLogical, compatibility notes](https://tetralogical.com/resources/accessible-components-library/compatibility/)).

#### Quirks our own runs hit

- NVDA announces the **value** of a text field ("blank") rather than its label, which is why the input and
  combobox tests are written that way;
- NVDA does not reach the items of a _closed_ menu, because they are not rendered - our menu test asserts
  them after opening it;
- VoiceOver's help banner occasionally steals an announcement: the one flaky step in this suite is the IBAN
  error message, and that is what the log shows when it fails.

#### Where the whole chain holds

- a native `<button>` with a name; `role="switch"` with `aria-checked`; `aria-disabled`, which readers
  announce as "unavailable" or "dimmed". These are the states a user needs most, and our own NVDA and
  VoiceOver runs confirm them.

### What deliberately does not get one

| category                   | examples                                                                                 | why                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| inherits a covered control | `input-amount`, `input-email`, `input-date`, `input-tel`, `input-stepper`, `input-range` | all six are `LocalizeMixin(LionInput)` and add no ARIA of their own, so their announcement is the one the `input` test pins. Caveat: that holds _only_ while the subclass adds nothing - `input-range` and `input-stepper` are the ones where the native input type can change what is announced (spinbutton/slider), so the first step there is a probe, not an assumption. |
| not a component            | `core`, `helpers`, `form-core`, `validate-messages`, `localize`, `overlays`              | mixins, translations, utilities and test bundles have nothing to announce; the overlay system is covered through `dialog` and `tooltip`.                                                                                                                                                                                                                                     |
| state instead of speech    | attribute wiring, focus position, `inert`/`aria-hidden`, absence                         | the reader only reflects those; see below.                                                                                                                                                                                                                                                                                                                                   |

### When a traditional test is better

Everything that is deterministic DOM behaviour belongs in a unit or component test: a screen reader test
makes it slower and flakier without making it stronger. Worked examples from this branch:

- **focus capture of a modal dialog** - the focus landing inside on open, and returning to the invoker on
  close, is a focus position. Four component tests pin it (`lion-dialog.test.js`); the screen reader test
  asserts the announcement.
- **`aria-haspopup` and `aria-expanded` on an invoker** - attributes on an element a reader does not
  vocalise as such, and not even present in a bare fixture, because `lion-select-rich` wires its invoker
  up itself.
- **a disabled button** - whether the state reaches the platform as `aria-disabled` (and leaves the tab
  order) is an attribute; the existing `LionButton` suite asserts exactly that. A reader only hears the
  consequence ("unavailable", "dimmed"), and the virtual reader does not model it.
- **absence** - "the content behind a modal is not announced" has no `sr.expect` equivalent for the real
  readers, so a component test asserting the attribute is the honest version.

`expect(el).to.be.accessible()` (axe) already runs in the normal suite for 22 components, so a missing
name, role or label fails there. What only a screen reader test can add is what the announcement actually
says.

Every axe call in this flow - in the screen reader tests and in the component tests written alongside them -
passes `{ ignoredRules: ['aria-allowed-role'] }` with the same short reason: Lion's overlay wrapper is a
`<dialog role="none">`, a dialog for the top layer while the real role sits on the content node, which axe
reports as `aria-allowed-role` and which Lion's own
[overlay rationale](https://lion.js.org/fundamentals/systems/overlays/rationale/#considerations) prescribes
ignoring. One shape and one reason everywhere, so a violation that is not that known one cannot hide inside an
exception.

That the wrapper is harmless is not taken on faith. The dialog and tooltip screen reader tests assert the role
and name of the content node and what the reader announces, and the menu component test asserts the wrapper
itself carries `role="none"` - the wrapper lives in an overlay host's shadow tree, so finding it needs a walk
through shadow roots.

## When the reader itself fails

A real reader is a process on a machine we do not control, and our CI logs show all three ways it lets us down:
it does not start (`NVDA cannot be started`, `Unable to activate application: VoiceOver`), or it starts and then
stops answering mid-run (`NVDA is not running` about three minutes in, after which every command in every
following test burns its 20s budget). The reader is not the thing under test, so the flow treats it as
infrastructure:

- `sr.reset()`, which runs before every test, checks that the reader still answers and **restarts it** if it does
  not (`[sr-recover] the <reader> screen reader had stopped; restarting it`). One crash therefore costs at most
  one test - with `retries: 1` for real readers, often none - instead of the rest of the file run.
- Starting already retries twice before giving up, and when it does give up the error says so explicitly: the
  runner, not the test.
- The preflight keeps printing the reader's own answer once a second before the run, without failing it: the
  tests stay the gate, but a run that fails because a reader died is recognisable from those lines, and the fix
  is a rerun rather than an edited expectation.
- On CI each affected file runs on its own, and a file that fails is retried once - but only when the log
  shows the reader misbehaved (`cannot be started`, `Unable to activate`, `is not running`, `did not answer
  after starting`). A real expectation failure fails again on that retry, so nothing is masked: the retry only
  stops a dead screen reader from colouring a green suite red. Every file's outcome is written to the job
  summary (`pass`, `passed after retry (the reader misbehaved)`, `FAIL`), so a red run states whether it was
  the reader or the code without log archaeology.

## Known limits

A server command has to answer within **20000ms**. That limit is hardcoded in
`@web/dev-server-core`'s `webSocketsPlugin` (a late answer fails the test with "Did not receive a
server response ... within 20000ms") and cannot be raised through the test runner config, so one
`sr.*` step has to fit in it. What makes a step slow:

- waiting for a reader to speak inside the command (that is why `sr.waitFor` defaults to 15s and
  why a reader that speaks slowly is a problem: VoiceOver's speech lags the command that caused it);
- typing or pressing **through** a reader that waits for the speech of every keystroke - VoiceOver
  typing an 18 character IBAN exceeded the limit, so its typing and pressing go through the
  browser's keyboard instead;
- an anchor that runs several reader commands: `sr.focus()` does one for VoiceOver (move the
  cursor, then ask for the announced item) plus a settle, and a third command pushed it over.

The virtual reader does not vocalise `aria-disabled`, and in our run it did not reach a `disabled` button
while walking either, so such an assertion is either a component test or a real-reader expectation. Local
authoring follows the usual split: seed with `virtual`, pin the real wording from the CI log.

`npm run lint:sr-command-budget` keeps the numbers we control on the safe side: the budget and
hard limit constants, the wait default, literal wait timeouts in the tests, and the test timeout
versus the time the whole suite may take. Every command that runs past the budget is also reported
at runtime (`[sr-budget] sr-type took 16.4s ...`), which is the only way to catch a _reader_ that
got slower.

## Commands

| command                  | returns             | description                                         |
| ------------------------ | ------------------- | --------------------------------------------------- |
| `sr.focus(selector)`     | `void`              | anchor the reader on a control (see below)          |
| `sr.initialize()`        | `Promise<Reader>`   | start the reader bound to this run                  |
| `sr.stop()`              | `Promise<void>`     | stop the reader                                     |
| `sr.reset()`             | `Promise<void>`     | clear the phrase log so a test sees one state       |
| `sr.phraseLog()`         | `Promise<string[]>` | every phrase spoken since the last reset            |
| `sr.itemText()`          | `Promise<string>`   | text of the item the reader is on                   |
| `sr.waitFor(phrase)`     | `Promise<string[]>` | wait until a phrase shows up                        |
| `sr.expect(expectation)` | `Promise<void>`     | assert the spoken phrases, all readers required     |
| `sr.press(key)`          | `Promise<void>`     | send a key through the reader                       |
| `sr.type(text)`          | `Promise<void>`     | type text through the reader                        |
| `sr.next(count?)`        | `Promise<void>`     | move to the next item                               |
| `sr.previous(count?)`    | `Promise<void>`     | move to the previous item                           |
| `sr.act()`               | `Promise<void>`     | activate the current item                           |
| `sr.interact()`          | `Promise<void>`     | start interacting with the current item             |
| `sr.stopInteracting()`   | `Promise<void>`     | stop interacting with the current item              |
| `exact(...phrases)`      | `SrPhraseList`      | phrase log has to match one to one                  |
| `contains(...phrases)`   | `SrPhraseList`      | phrases have to appear in this order                |
| `containsLike(...texts)` | `SrPhraseList`      | each text has to be part of a spoken phrase         |
| `once(...texts)`         | `SrPhraseList`      | each text has to be spoken in exactly one utterance |

Note on VoiceOver: its cursor does not start inside the browser. The machine setup
leaves a mounted preferences volume in the Finder and VoiceOver reads that instead
(its log held `"guidepup-voiceover-preferences-macos-15 Volume"` for every phrase in
CI), so the flow puts the browser in front and selects its web content through the item
chooser once the reader is up - the recipe from guidepup's own Playwright example, with
the public commands. `screenreaderPlugin({ appId })` names the browser's macOS
application id (Playwright's webkit build by default).

Note on `sr.reset()`: it only clears the logs. A real reader is left running and is
not repositioned. VoiceOver has `keyboardCommands.moveToFirst`, NVDA has no such
command, and restarting NVDA between tests means start/stop bookkeeping on a reader
that throws on a double start ("NVDA is already running") and on stopping one that
is not running ("NVDA is not running"). The virtual reader restarts its document.

Because a real reader is not repositioned, a test says what it is about:
`sr.focus('lion-input-iban')` focuses the control a component delegates focus to
(its inner input, which Lion fields keep in the light DOM), and NVDA and VoiceOver
follow that OS focus. The virtual reader has its own cursor instead of OS focus, so
a test that needs it to walk to the control also calls `sr.next()`. Both are the
same two lines per test, and neither depends on where the reader was left after the
previous test.

`containsLike` exists for what a reader _decorates_: a live region announcement
arrives as `"polite: Error,, Please enter a valid IBAN."`, where the politeness and the
joined additions phrase are not what a user hears. The message itself is asserted with
`containsLike('Please enter a valid IBAN')`; use `contains` when the whole phrase is
the point.

`once` exists for the announcement that is read out _twice_, which is the most common
screen reader bug and one that `contains` and `containsLike` cannot see: a phrase read
twice satisfies them exactly as well as one read once. It counts the utterances that
contain the text and fails on anything but one, so a live region that fires again, a
description that is both rendered and described, or a field announced by two nodes turns
the run red:

```js
await sr.expect({ virtual: once('Ada'), nvda: once('Ada'), voiceover: once('Ada') });
```

The failure names the count: `"Ada" was spoken 3 times, expected exactly once`. Because
matching is a substring of the utterance, the text has to be distinctive - `once('Name')`
also matches the label's own utterance next to the control's phrase, which is real speech
but rarely what was meant.

Note on waits: `sr.waitFor()` defaults to 15s, below the 20s after which the browser
side gives up on a test runner command, so a phrase that never comes is reported as
that phrase and not as a transport error. `sr.waitFor()` matches on `includes`, so it
works with a decorated phrase.

Note on committing a value: a real reader leaves the page on `Tab` when the field is the
only focusable thing in it (the next stop is the browser chrome, and the log then holds
"localhost:8000 … Google Chrome for Testing, region"), and NVDA echoes every character it
types while typing. So a test fixture keeps a focusable neighbour next to the field, the
test types, presses `Tab` to commit (`FormatMixin` commits on change) and `Shift+Tab` to
come back to the field, and then re-anchors with `sr.focus()` + `sr.next()`. Waiting for
the typed value happens in the DOM, not in the reader's log.

Note on `sr.focus()`: for the virtual reader it gives the reader a fresh walk of the page
(the virtual reader has no OS focus to follow, so the `sr.next()` steps start from the
top again) and leaves the phrase log alone, so a test still asserts over everything that
was said before.

## License

MIT
