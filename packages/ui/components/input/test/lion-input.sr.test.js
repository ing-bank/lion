import { expect, fixture } from '@open-wc/testing';
import { html } from 'lit';
import sr, { containsLike } from 'test-runner-sr/commands.js';
import { Pattern } from '@lion/ui/form-core.js';
import '@lion/ui/define/lion-input.js';

const visibleMessage = 'Please use alphanumeric characters only (do not use !@##$%^%&*())';
const screenReaderMessage = 'Please use alphanumeric characters only';

describe('<lion-input> validation getScreenReaderMessage screen reader', () => {
  /** @type {string} */
  let reader;

  before(async () => {
    reader = await sr.initialize();
  });

  after(async () => {
    await sr.stop();
  });

  beforeEach(async () => {
    await sr.reset();
  });

  it('reads the screen reader message instead of the visible message', async () => {
    const el = /** @type {import('@lion/ui/input.js').LionInput} */ (
      await fixture(html`
        <lion-input
          label="Username"
          .submitted=${true}
          .modelValue=${'ab!c'}
          .validators=${[
            new Pattern(/^[a-z0-9]*$/i, {
              getMessage: () => visibleMessage,
              getScreenReaderMessage: () => screenReaderMessage,
            }),
          ]}
        ></lion-input>
      `)
    );
    await el.feedbackComplete;

    await sr.focus('lion-input');
    await sr.next();
    await sr.expect({
      virtual: containsLike(screenReaderMessage),
      nvda: containsLike(screenReaderMessage),
      voiceover: containsLike(screenReaderMessage),
    });
    // The virtual reader builds live region text from textContent, ignoring aria-hidden, so only
    // real readers can prove the visible message is not read
    if (reader !== 'virtual') {
      expect((await sr.phraseLog()).join(' ')).to.not.include('do not use');
    }
  });
});
