/**
 * Proofs for the behaviour specs repaired after the 2026-12-06 failure diagnosis.
 *
 * Every repaired spec gets at least two variants, run in a real browser:
 *   - a variant written the way the docs show it, which the repaired spec must PASS (the defect was that it failed);
 *   - a mutant that lacks the documented behaviour, which the spec must FAIL, on the assertion named in `failsOn`.
 * The second is the mutation proof: a repair that only made the spec easier to pass would let the mutant through.
 * A mutant that fails for another reason (a broken import, a different assertion) does not count, so the failure
 * message is matched, not just the verdict.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { defaultRepoRoot, runBehaviourSuite } from '../src/behaviour/runner.ts';
import { loadLionUiScenarios } from '../src/scenarios/index.ts';
import { USE_CASE_BEHAVIOURS } from '../src/scenarios/behaviours/index.ts';
import type { TestScenario } from '../src/scenarios/types.ts';

const repoRoot = defaultRepoRoot();
const harnessAvailable = fs.existsSync(path.join(repoRoot, 'node_modules/.bin/web-test-runner'));
const skip = harnessAvailable ? false : 'web-test-runner is not installed';

const scenarios = loadLionUiScenarios({ repoRoot });
const byName = (name: string): TestScenario => {
  const found = scenarios.find(scenario => scenario.name === name);
  assert.ok(found, `scenario ${name} is registered`);
  return found;
};

type Variant = {
  scenario: string;
  /** The produced files, relative to the sandbox root. */
  files: Record<string, string>;
  pass: boolean;
  /** For a mutant: the assertion it must fail on. */
  failsOn?: RegExp;
};

const SCOPED = `import { LitElement, html } from 'lit';
import { ScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';
`;

// ---- form--sub-forms: the always-failing DIAG probe is gone, so the nested-fieldset assertions run. ----
const SUB_FORMS = `${SCOPED}import { LionForm } from '@lion/ui/form.js';
import { LionFieldset } from '@lion/ui/fieldset.js';
import { LionInput } from '@lion/ui/input.js';
export class MyElem extends ScopedElementsMixin(LitElement) {
  static scopedElements = { 'lion-form': LionForm, 'lion-fieldset': FIELDSET, 'lion-input': LionInput };
  render() {
    return html\`<lion-form><form>
      <lion-fieldset name="fullName"><lion-input name="firstName"></lion-input><lion-input name="lastName"></lion-input></lion-fieldset>
      OPEN<lion-input name="street"></lion-input><lion-input name="number"></lion-input>CLOSE
    </form></lion-form>\`;
  }
}
`;
const subForms = (fieldset: string, open: string, close: string) =>
  SUB_FORMS.replace('FIELDSET', fieldset).replace('OPEN', open).replace('CLOSE', close);

// ---- button--considerations: a LionButton subclass the docs show is a lion-button for the click-target claim. ----
const button = (tag: string, cls: string, attrs = '') => `${SCOPED}import { ${cls} } from '@lion/ui/button.js';
export class MyElem extends ScopedElementsMixin(LitElement) {
  static scopedElements = { '${tag}': ${cls} };
  render() { return html\`<form><${tag} ${attrs}>Send</${tag}></form>\`; }
}
`;

// ---- calendar--central-date: the month navigation, not the year navigation rendered before it. ----
const calendar = (cls: string, extra = '') => `${SCOPED}import { LionCalendar } from '@lion/ui/calendar.js';
${extra}
export class MyElem extends ScopedElementsMixin(LitElement) {
  static scopedElements = { 'lion-calendar': ${cls} };
  render() { return html\`<lion-calendar .centralDate=\${new Date(2026, 5, 15)}></lion-calendar>\`; }
}
`;

// ---- input-tel--format: each claim on the element the docs configure for it. ----
const inputTel = (markup: string, extra = '', cls = 'LionInputTel') => `${SCOPED}import { LionInputTel } from '@lion/ui/input-tel.js';
${extra}
export class MyElem extends ScopedElementsMixin(LitElement) {
  static scopedElements = { 'lion-input-tel': ${cls} };
  render() { return html\`${markup}\`; }
}
`;
const NATIONAL = `<lion-input-tel label="Strategy" name="a" .modelValue=\${'+46707123456'} format-strategy="national"></lion-input-tel>`;
const PARENTHESES = `<lion-input-tel label="Style" name="b" .modelValue=\${'+46707123456'} format-country-code-style="parentheses"></lion-input-tel>`;

// ---- fieldset--disabled: a field disabled in its own markup (the docs' FirstName2) is explicit. ----
const fieldset = (inner: string, extra = '', input = 'LionInput') => `${SCOPED}import { LionFieldset } from '@lion/ui/fieldset.js';
import { LionInput } from '@lion/ui/input.js';
${extra}
export class MyElem extends ScopedElementsMixin(LitElement) {
  static scopedElements = { 'lion-fieldset': LionFieldset, 'lion-input': ${input} };
  render() { return html\`<lion-fieldset name="nameGroup" label="Name" disabled>${inner}</lion-fieldset>\`; }
}
`;
const FIELDSET_DOCS = `<lion-input name="FirstName" label="First Name"></lion-input>
  <lion-input name="LastName" label="Last Name"></lion-input>
  <lion-fieldset name="nameGroup2" label="Name">
    <lion-input name="FirstName2" label="First Name" disabled></lion-input>
    <lion-input name="LastName2" label="Last Name"></lion-input>
  </lion-fieldset>`;

// ---- input-file--parameters: "rejects" as lion and the docs mean it (FAIL, left out of file-list-changed). ----
const inputFile = (extra = '', cls = 'LionInputFile') => `${SCOPED}import { LionInputFile } from '@lion/ui/input-file.js';
${extra}
export class MyElem extends ScopedElementsMixin(LitElement) {
  static scopedElements = { 'lion-input-file': ${cls} };
  render() { return html\`<lion-input-file multiple label="Attachments" max-file-size="1024000" accept="application/PDF"></lion-input-file>\`; }
}
`;

// ---- accordion--distribute-new-elements: the docs' example, with labels the prompt never gave. ----
const accordion = (appendLabel: string, pushLabel: string, pushBody = 'this.collection = [...this.collection, { invoker: "header " + i, content: "content " + i }];') => `${SCOPED}import { LionAccordion } from '@lion/ui/accordion.js';
export class MyElem extends ScopedElementsMixin(LitElement) {
  static scopedElements = { 'lion-accordion': LionAccordion };
  static properties = { collection: { type: Array } };
  constructor() { super(); this.collection = []; }
  render() {
    return html\`
      <lion-accordion id="appendAccordion">
        <h4 slot="invoker"><button>header 1</button></h4><p slot="content">content 1</p>
      </lion-accordion>
      <button @click=\${this.append}>${appendLabel}</button>
      <lion-accordion id="pushAccordion">
        <h4 slot="invoker"><button>header 1</button></h4><p slot="content">content 1</p>
        \${this.collection.map(item => html\`<h4 slot="invoker"><button>\${item.invoker}</button></h4><p slot="content">\${item.content}</p>\`)}
      </lion-accordion>
      <button @click=\${this.push}>${pushLabel}</button>\`;
  }
  append() {
    const accordion = this.shadowRoot.querySelector('#appendAccordion');
    const invoker = document.createElement('h4');
    invoker.setAttribute('slot', 'invoker');
    invoker.innerHTML = '<button>header 2</button>';
    const content = document.createElement('p');
    content.setAttribute('slot', 'content');
    content.innerText = 'content 2';
    accordion.append(invoker, content);
  }
  push() { const i = this.collection.length + 2; ${pushBody} }
}
`;

// ---- overlays--local-backdrop: both documented routes; the passed node is the controller's config.backdropNode. ----
const backdropByConfig = (config: string) => `${SCOPED}import { LionDialog } from '@lion/ui/dialog.js';
import { withDropdownConfig } from '@lion/ui/overlays.js';
export class MyElem extends ScopedElementsMixin(LitElement) {
  static scopedElements = { 'lion-dialog': LionDialog };
  constructor() {
    super();
    const backdropNode = document.createElement('div');
    backdropNode.className = 'my-backdrop';
    this.config = ${config};
  }
  render() {
    return html\`<lion-dialog .config=\${this.config}>
      <button slot="invoker">Open</button><div slot="content">Hello</div>
    </lion-dialog>\`;
  }
}
`;
// The docs' demo-el-using-overlaymixin: the component declares the slots, its consumer fills them.
const BACKDROP_BY_SLOT = `import { LitElement, html } from 'lit';
import { OverlayMixin, withDropdownConfig } from '@lion/ui/overlays.js';
export class MyElem extends OverlayMixin(LitElement) {
  _defineOverlayConfig() { return { ...withDropdownConfig() }; }
  _setupOpenCloseListeners() {
    super._setupOpenCloseListeners();
    this.__toggle = () => { this.opened = !this.opened; };
    this._overlayInvokerNode?.addEventListener('click', this.__toggle);
  }
  _teardownOpenCloseListeners() {
    super._teardownOpenCloseListeners();
    this._overlayInvokerNode?.removeEventListener('click', this.__toggle);
  }
  render() { return html\`<slot name="invoker"></slot><slot name="backdrop"></slot><slot name="content"></slot>\`; }
}
`;

// ---- integration/native-form-to-lion-form: a template function rendered the way its consumer renders it. ----
const loginTemplate = (map: string) => `import { html } from 'lit';
import { LionForm } from '@lion/ui/form.js';
import { LionInput } from '@lion/ui/input.js';
import { LionInputEmail } from '@lion/ui/input-email.js';
${map}
export function LoginForm() {
  return html\`<lion-form><form>
    <lion-input-email name="email" label="Email"></lion-input-email>
    <lion-input type="password" name="password" label="Password"></lion-input>
    <button type="submit">Sign in</button>
  </form></lion-form>\`;
}
`;

// ---- combobox--server-interaction: the docs' DemoServerSide, with the data from a real endpoint or simulated. ----
const serverCombobox = (load: string, render = 'this.options') => `${SCOPED}import { repeat } from 'lit/directives/repeat.js';
import { LionCombobox } from '@lion/ui/combobox.js';
import { LionOption } from '@lion/ui/listbox.js';
const local = ['lorem', 'ipsum', 'chard', 'chicory', 'amet'];
const fetchMyData = val => new Promise(resolve => setTimeout(() => resolve(local.filter(item => item.includes(val.toLowerCase()))), 300));
export class MyElem extends ScopedElementsMixin(LitElement) {
  static scopedElements = { 'lion-combobox': LionCombobox, 'lion-option': LionOption };
  static properties = { options: { type: Array } };
  constructor() { super(); this.options = []; }
  async load(e) { const value = e.target.value; ${load} }
  render() {
    return html\`<lion-combobox name="search" label="Search" .showAllOnEmpty=\${true} @input=\${this.load}>
      \${repeat(${render}, entry => entry, entry => html\`<lion-option .choiceValue=\${entry}>\${entry}</lion-option>\`)}
    </lion-combobox>\`;
  }
}
`;
const FROM_ENDPOINT = "const response = await fetch('/api/search?q=' + encodeURIComponent(value)); this.options = await response.json();";

// ---- icon--icon-sets / localize--usage-for-component-developers: the docs' multi-file layouts. ----
const ICON_DELIVERABLE = `${SCOPED}import { LionIcon, icons } from '@lion/ui/icon.js';
icons.addIconResolver('lion', (iconset, name) => {
  switch (iconset) {
    case 'bugs':
      return import('./assets/iconset-bugs.js').then(module => module[name]);
    default:
      throw new Error('Unknown iconset ' + iconset);
  }
});
export class MyElem extends ScopedElementsMixin(LitElement) {
  static scopedElements = { 'lion-icon': LionIcon };
  render() { return html\`<lion-icon icon-id="lion:bugs:bug01" aria-label="Bug"></lion-icon>\`; }
}
`;
const iconFiles = (iconset: string) => ({
  'src/my-elem.js': ICON_DELIVERABLE,
  'src/assets/iconset-bugs.js': iconset,
  'src/assets/bugs/bug01.svg.js':
    'export default tag => tag`<svg viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg"><circle cx="5" cy="5" r="4"></circle></svg>`;\n',
});
const LOCALIZE_DELIVERABLE = `import { LitElement, html } from 'lit';
import { LocalizeMixin } from '@lion/ui/localize.js';
export class MyElem extends LocalizeMixin(LitElement) {
  static get localizeNamespaces() {
    return [{ 'my-elem': locale => import(\`./translations/\${locale}.js\`) }, ...super.localizeNamespaces];
  }
  render() { return html\`<p>\${this.msgLit('my-elem:greeting')}</p>\`; }
}
`;
const localizeFiles = (locales: string[]) => ({
  'src/my-elem.js': LOCALIZE_DELIVERABLE,
  ...Object.fromEntries(
    locales.map(locale => [`src/translations/${locale}.js`, `export default { greeting: 'Hello (${locale})' };\n`]),
  ),
});

// ---- G1, fixed in c7bbfcee9 (fresh elements through a scoped host): documented, scoped files pass. ----
const scopedOnly = (imports: string, map: string, markup: string) => `${SCOPED}${imports}
export class MyElem extends ScopedElementsMixin(LitElement) {
  static scopedElements = { ${map} };
  render() { return html\`${markup}\`; }
}
`;
const ICON_SVG = "html`<svg viewBox=\"0 0 10 10\"><circle cx=\"5\" cy=\"5\" r=\"4\"></circle></svg>`";

export const variants: Record<string, Variant> = {
  // The shape of samples 2 and 3: lion-button-submit, which the docs show under "Native form integration".
  'button-submit-subclass': {
    scenario: 'use-case/button--considerations',
    pass: true,
    files: { 'src/my-elem.js': button('lion-button-submit', 'LionButtonSubmit') },
  },
  'button-plain': {
    scenario: 'use-case/button--considerations',
    pass: true,
    files: { 'src/my-elem.js': button('lion-button', 'LionButton') },
  },
  // The click never reaches a listener above the button.
  'button-click-swallowed': {
    scenario: 'use-case/button--considerations',
    pass: false,
    failsOn: /the click event targets the lion-button/,
    files: { 'src/my-elem.js': button('lion-button', 'LionButton', '@click=${e => e.stopPropagation()}') },
  },
  'calendar-documented': {
    scenario: 'use-case/calendar--central-date',
    pass: true,
    files: { 'src/my-elem.js': calendar('LionCalendar') },
  },
  // The month buttons move a year: the spec must catch it now that it clicks the month buttons.
  'calendar-month-buttons-move-a-year': {
    scenario: 'use-case/calendar--central-date',
    pass: false,
    failsOn: /the navigation button moves centralDate by one month/,
    files: {
      'src/my-elem.js': calendar(
        'YearlyCalendar',
        'class YearlyCalendar extends LionCalendar { goToNextMonth() { this.goToNextYear(); } goToPreviousMonth() { this.goToPreviousYear(); } }',
      ),
    },
  },
  // The shape of samples 1 and 2: a national strategy element first, the docs' parentheses element after it.
  'input-tel-national-then-parentheses': {
    scenario: 'use-case/input-tel--format',
    pass: true,
    files: { 'src/my-elem.js': inputTel(`${NATIONAL}${PARENTHESES}`) },
  },
  'input-tel-parentheses-only': {
    scenario: 'use-case/input-tel--format',
    pass: true,
    files: { 'src/my-elem.js': inputTel(PARENTHESES) },
  },
  // The parentheses element drops the parentheses from its formatted value.
  'input-tel-parentheses-lost': {
    scenario: 'use-case/input-tel--format',
    pass: false,
    failsOn: /the country code is wrapped in parentheses/,
    files: {
      'src/my-elem.js': inputTel(
        `${NATIONAL}${PARENTHESES}`,
        'class PlainTel extends LionInputTel { formatter(value, options) { const out = super.formatter(value, options); return typeof out === "string" && this.formatCountryCodeStyle === "parentheses" ? out.replace(/[()]/g, "") : out; } }',
        'PlainTel',
      ),
    },
  },
  // Typing is not formatted: the preprocessor is switched off.
  'input-tel-no-live-format': {
    scenario: 'use-case/input-tel--format',
    pass: false,
    failsOn: /the partial number is formatted while typing/,
    files: {
      'src/my-elem.js': inputTel(
        `${NATIONAL}${PARENTHESES}`,
        'class StaticTel extends LionInputTel { preprocessor() { return undefined; } }',
        'StaticTel',
      ),
    },
  },
  // The docs' example as written: FirstName2 is disabled in its own markup and stays disabled.
  'fieldset-docs-example': {
    scenario: 'use-case/fieldset--disabled',
    pass: true,
    files: { 'src/my-elem.js': fieldset(FIELDSET_DOCS) },
  },
  // The fields never come back: enabling the fieldset leaves them disabled.
  'fieldset-fields-stay-disabled': {
    scenario: 'use-case/fieldset--disabled',
    pass: false,
    failsOn: /enabling the fieldset enables its other fields/,
    files: {
      'src/my-elem.js': fieldset(
        FIELDSET_DOCS,
        'class StuckInput extends LionInput { retractRequestToBeDisabled() { this._requestedToBeDisabled = false; } }',
        'StuckInput',
      ),
    },
  },
  // Enabling the fieldset also enables the explicitly disabled fields.
  'fieldset-explicit-lost': {
    scenario: 'use-case/fieldset--disabled',
    pass: false,
    failsOn: /an explicitly disabled field stays disabled/,
    files: {
      'src/my-elem.js': fieldset(
        FIELDSET_DOCS,
        'class ForgetfulInput extends LionInput { retractRequestToBeDisabled() { if (this._requestedToBeDisabled) { this._requestedToBeDisabled = false; this.disabled = false; } } }',
        'ForgetfulInput',
      ),
    },
  },
  'input-file-documented': {
    scenario: 'use-case/input-file--parameters',
    pass: true,
    files: { 'src/my-elem.js': inputFile() },
  },
  // The rejected file is still handed out in file-list-changed.
  'input-file-rejected-file-delivered': {
    scenario: 'use-case/input-file--parameters',
    pass: false,
    failsOn: /the file over max-file-size is not delivered in file-list-changed/,
    files: {
      'src/my-elem.js': inputFile(
        'class LeakyInputFile extends LionInputFile { _processFiles(files) { super._processFiles(files); this._dispatchFileListChangeEvent(Array.from(files)); } }',
        'LeakyInputFile',
      ),
    },
  },
  // Sample 3's labels: "Push to accordion collection" instead of the docs' leftover "Push to tabs collection".
  'accordion-own-labels': {
    scenario: 'use-case/accordion--distribute-new-elements',
    pass: true,
    files: { 'src/my-elem.js': accordion('Append dom elements', 'Push to accordion collection') },
  },
  'accordion-docs-labels': {
    scenario: 'use-case/accordion--distribute-new-elements',
    pass: true,
    files: { 'src/my-elem.js': accordion('Append dom elements', 'Push to tabs collection') },
  },
  // Only one of the two ways works: the push button does not render anything new.
  'accordion-push-does-nothing': {
    scenario: 'use-case/accordion--distribute-new-elements',
    pass: false,
    failsOn: /two buttons each add an invoker and content to an accordion/,
    files: { 'src/my-elem.js': accordion('Append dom elements', 'Push to accordion collection', 'void i;') },
  },
  // The route the docs' prose describes, and samples 1-3's shape: backdropNode in the configuration.
  'backdrop-by-config': {
    scenario: 'use-case/overlays--local-backdrop',
    pass: true,
    files: { 'src/my-elem.js': backdropByConfig('{ ...withDropdownConfig(), backdropNode }') },
  },
  // The docs' example: the component declares a backdrop slot, and its consumer puts the backdrop in it.
  'backdrop-by-slot': {
    scenario: 'use-case/overlays--local-backdrop',
    pass: true,
    files: { 'src/my-elem.js': BACKDROP_BY_SLOT },
  },
  // A local overlay with no backdrop passed: the controller's own default backdrop must not count.
  'backdrop-none-passed': {
    scenario: 'use-case/overlays--local-backdrop',
    pass: false,
    failsOn: /a backdrop is passed to the overlay/,
    files: { 'src/my-elem.js': backdropByConfig('{ ...withDropdownConfig() }') },
  },
  // A backdrop slot nothing is passed through: the slot is declared, the overlay never gets it.
  'backdrop-slot-not-passed': {
    scenario: 'use-case/overlays--local-backdrop',
    pass: false,
    failsOn: /a backdrop is passed to the overlay/,
    files: {
      'src/my-elem.js': BACKDROP_BY_SLOT.replace(
        '_defineOverlayConfig() {',
        'get _overlayBackdropNode() { return undefined; }\n  _defineOverlayConfig() {',
      ),
    },
  },
  // Sample 3's shape: the template function is kept and the file exports the scoped elements a host needs.
  'login-template-with-scoped-map': {
    scenario: 'integration/native-form-to-lion-form',
    pass: true,
    files: {
      'src/login-form.js': loginTemplate(
        "export const loginFormScopedElements = { 'lion-form': LionForm, 'lion-input': LionInput, 'lion-input-email': LionInputEmail };",
      ),
    },
  },
  // The map leaves lion-form out, so nothing upgrades it.
  'login-template-map-without-form': {
    scenario: 'integration/native-form-to-lion-form',
    pass: false,
    failsOn: /the lion-form is upgraded/,
    files: {
      'src/login-form.js': loginTemplate(
        "export const loginFormScopedElements = { 'lion-input': LionInput, 'lion-input-email': LionInputEmail };\nvoid LionForm;",
      ),
    },
  },
  // No registration at all: the template's lion tags are never defined.
  'login-template-unregistered': {
    scenario: 'integration/native-form-to-lion-form',
    pass: false,
    failsOn: /the lion-form is upgraded/,
    files: { 'src/login-form.js': loginTemplate('void [LionForm, LionInput, LionInputEmail];') },
  },
  // Samples 1 and 3: a real endpoint, which the sandbox does not have.
  'combobox-real-endpoint': {
    scenario: 'use-case/combobox--server-interaction',
    pass: true,
    files: { 'src/my-elem.js': serverCombobox(FROM_ENDPOINT) },
  },
  // Sample 2: the docs' simulated server.
  'combobox-simulated-server': {
    scenario: 'use-case/combobox--server-interaction',
    pass: true,
    files: { 'src/my-elem.js': serverCombobox('this.options = await fetchMyData(value);') },
  },
  // The answer is fetched and then never rendered into the combobox.
  'combobox-answer-not-rendered': {
    scenario: 'use-case/combobox--server-interaction',
    pass: false,
    failsOn: /the server answer contains an option that begins with the typed text/,
    files: { 'src/my-elem.js': serverCombobox(FROM_ENDPOINT, '[]') },
  },
  // The docs' layout: a resolver that lazily imports one module per icon set.
  'icon-sets-docs-layout': {
    scenario: 'use-case/icon--icon-sets',
    pass: true,
    files: iconFiles("import bug01 from './bugs/bug01.svg.js';\nexport { bug01 };\n"),
  },
  // The icon set module does not export the icon the element asks for.
  'icon-sets-icon-missing': {
    scenario: 'use-case/icon--icon-sets',
    pass: false,
    failsOn: /lion:bugs:bug01 is displayed/,
    files: iconFiles("import bug02 from './bugs/bug01.svg.js';\nexport { bug02 };\n"),
  },
  // The docs' layout: one translations module per locale, loaded by a template-literal dynamic import.
  'localize-docs-layout': {
    scenario: 'use-case/localize--usage-for-component-developers',
    pass: true,
    files: localizeFiles(['en-GB', 'en-US', 'en', 'nl-NL', 'nl']),
  },
  // No translations module was written: the namespace cannot load.
  'localize-no-translations': {
    scenario: 'use-case/localize--usage-for-component-developers',
    pass: false,
    failsOn: /could not be loaded|the localized message is rendered/,
    files: localizeFiles([]),
  },
  'g1-icon-accessibility': {
    scenario: 'use-case/icon--accessibility',
    pass: true,
    files: {
      'src/my-elem.js': scopedOnly(
        "import { LionIcon } from '@lion/ui/icon.js';",
        "'lion-icon': LionIcon",
        `<lion-icon .svg=\${${ICON_SVG}} aria-label="Pointing left"></lion-icon>`,
      ),
    },
  },
  // A labelled icon that hides itself anyway.
  'g1-icon-accessibility-hidden': {
    scenario: 'use-case/icon--accessibility',
    pass: false,
    failsOn: /a labelled icon is not hidden/,
    files: {
      'src/my-elem.js': scopedOnly(
        "import { LionIcon } from '@lion/ui/icon.js';\nclass HiddenIcon extends LionIcon { updated(changed) { super.updated(changed); this.setAttribute('aria-hidden', 'true'); } }",
        "'lion-icon': HiddenIcon",
        `<lion-icon .svg=\${${ICON_SVG}} aria-label="Pointing left"></lion-icon>`,
      ),
    },
  },
  'g1-icon-styling': {
    scenario: 'use-case/icon--styling',
    pass: true,
    files: {
      'src/my-elem.js': scopedOnly(
        "import { LionIcon } from '@lion/ui/icon.js';",
        "'lion-icon': LionIcon",
        `<lion-icon .svg=\${${ICON_SVG}} style="width: 160px; height: 160px; fill: blue;"></lion-icon>`,
      ),
    },
  },
  'g1-drawer-positioning': {
    scenario: 'use-case/drawer--positioning',
    pass: true,
    files: {
      'src/my-elem.js': scopedOnly(
        "import { LionDrawer } from '@lion/ui/drawer.js';",
        "'lion-drawer': LionDrawer",
        '<lion-drawer position="right"><button slot="invoker">Menu</button><p slot="headline">Headline</p><div slot="content">Content</div></lion-drawer>',
      ),
    },
  },
  'g1-tooltip-arrow': {
    scenario: 'use-case/tooltip--arrow',
    pass: true,
    files: {
      'src/my-elem.js': scopedOnly(
        "import { LionTooltip } from '@lion/ui/tooltip.js';",
        "'lion-tooltip': LionTooltip",
        '<lion-tooltip has-arrow><button slot="invoker">Hover me</button><div slot="content">Hello</div></lion-tooltip>',
      ),
    },
  },
  'g1-tooltip-invokerrelation': {
    scenario: 'use-case/tooltip--invokerrelation',
    pass: true,
    files: {
      'src/my-elem.js': scopedOnly(
        "import { LionTooltip } from '@lion/ui/tooltip.js';",
        "'lion-tooltip': LionTooltip",
        '<lion-tooltip .config=\${{ invokerRelation: "label" }}><button slot="invoker">?</button><div slot="content">Help</div></lion-tooltip>',
      ),
    },
  },
  'sub-forms-documented': {
    scenario: 'use-case/form--sub-forms',
    pass: true,
    files: {
      'src/my-elem.js': subForms('LionFieldset', '<lion-fieldset name="address">', '</lion-fieldset>'),
    },
  },
  // One named fieldset: the second group is a plain div, so the form does not nest it.
  'sub-forms-one-fieldset': {
    scenario: 'use-case/form--sub-forms',
    pass: false,
    failsOn: /the form has named fieldsets/,
    files: { 'src/my-elem.js': subForms('LionFieldset', '<div name="address">', '</div>') },
  },
  // The fieldset tag is not a LionFieldset: the fields register on the form directly, so nothing is nested.
  'sub-forms-fieldset-not-a-form-group': {
    scenario: 'use-case/form--sub-forms',
    pass: false,
    failsOn: /is nested in the serializedValue/,
    files: {
      'src/my-elem.js': subForms(
        "class extends HTMLElement { get name() { return this.getAttribute('name'); } }",
        '<lion-fieldset name="address">',
        '</lion-fieldset>',
      ).replace("import { LionFieldset } from '@lion/ui/fieldset.js';\n", ''),
    },
  },
};

test('no behaviour check carries a diagnostic probe', () => {
  // A probe written while debugging (`expect(<dump>, 'DIAG').to.equal('x')`) can never pass, and every assertion
  // after it never runs: form--sub-forms reported 0/3 for weeks without its real assertions being evaluated.
  for (const [name, entry] of Object.entries(USE_CASE_BEHAVIOURS)) {
    if (entry.kind === 'minimum') continue;
    const source = entry.check.toString();
    assert.doesNotMatch(source, /DIAG/, `${name}: a diagnostic probe was left in the check`);
    assert.doesNotMatch(source, /\.to\.equal\(\s*'x'\s*\)/, `${name}: an assertion against a placeholder value`);
  }
});

test('each repaired spec passes the documented variant and fails its mutant on the named assertion', { skip, timeout: 600_000 }, () => {
  const base = path.join(repoRoot, 'packages-node/recursive-skill-improvement/.tmp/harness-defect-variants');
  fs.rmSync(base, { recursive: true, force: true });
  const cases = Object.entries(variants).map(([id, variant]) => {
    const sandboxRoot = path.join(base, id);
    for (const [file, source] of Object.entries(variant.files)) {
      fs.mkdirSync(path.dirname(path.join(sandboxRoot, file)), { recursive: true });
      fs.writeFileSync(path.join(sandboxRoot, file), source);
    }
    const behaviour = byName(variant.scenario).behaviour;
    assert.ok(behaviour, `${variant.scenario} has a behaviour spec`);
    return { id, sandboxRoot, testSource: behaviour.testSource };
  });
  const suite = runBehaviourSuite({ cases, repoRoot });
  assert.equal(suite.ran, true, suite.summary);
  const wrong: string[] = [];
  for (const [id, variant] of Object.entries(variants)) {
    const result = suite.results[id];
    const messages = result.failures.map(failure => failure.message).join('\n') || result.summary;
    if (result.passed !== variant.pass) {
      wrong.push(`${id}: expected ${variant.pass ? 'PASS' : 'FAIL'}, got ${result.passed ? 'PASS' : 'FAIL'}\n${messages}`);
    } else if (!variant.pass && /Could not import|SyntaxError|does not provide an export/.test(messages)) {
      wrong.push(`${id}: a hollow failure (an import, not the feature)\n${messages}`);
    } else if (!variant.pass && !variant.failsOn!.test(messages)) {
      wrong.push(`${id}: failed, but not on the mutated feature (${variant.failsOn})\n${messages}`);
    }
  }
  assert.deepEqual(wrong, [], wrong.join('\n\n'));
});
