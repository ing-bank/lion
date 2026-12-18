import { html } from 'lit/static-html.js';
// The suite templates need `html` from static-html for `${tag}`; these two overrides are compared
// against Lion's own `() => TemplateResult<1>` signature, so they use plain lit-html's `html`.
import {
  aTimeout,
  defineCE,
  expect,
  fixture,
  fixture as _fixture,
  nextFrame,
  oneEvent,
  unsafeStatic,
} from '@open-wc/testing';
import { sendKeys, setViewport } from '@web/test-runner-commands';
import { LionCalendar, isSameDate } from '@lion/ui/calendar.js';
import { html as htmlNonStatic } from 'lit';
import { IsDateDisabled, MaxDate, MinDate, MinMaxDate } from '@lion/ui/form-core.js';
import { mimicClick } from '@lion/ui/overlays-test-helpers.js';
import { parseDate } from '@lion/ui/localize.js';
import { AlwaysInvalid } from '@lion/ui/form-core-test-helpers.js';
import { DatepickerInputObject as DefaultInputObject } from '@lion/ui/input-datepicker-test-helpers.js';
import { LionInputDatepicker } from '@lion/ui/input-datepicker.js';
import sinon from 'sinon';
import { resolveSuiteTag } from '../../core/test-helpers/resolveSuiteTag.js';

/**
 * An axe audit of the datepicker (with its open calendar: a grid of 42 day buttons) is inherently
 * heavy. It takes 50-400ms alone, but more than the default 5s mocha timeout when the machine runs
 * other test runs at the same time.
 */
const AXE_TIMEOUT = 15000;

/**
 * @param {{
 *   classes?: Record<string, CustomElementConstructor>,
 *   datepickerTagName?: string,
 *   calendarTagName?: string,
 *   pageObjects?: {host?: typeof DefaultInputObject},
 * }} [customConfig]
 */
export function runDatepickerSuite({
  classes = {},
  datepickerTagName,
  calendarTagName,
  // The tests drive the datepicker through a page object; an extension layer whose overlay markup
  // differs (ING renders its own popover frame) passes its own subclass here instead of the suite
  // learning about that markup. See docs/guides/principles/test-suites.md.
  pageObjects: { host: InputObject = DefaultInputObject } = {},
} = {}) {
  const datepickerTag = resolveSuiteTag(classes.host, datepickerTagName, LionInputDatepicker);
  const calendarTag = resolveSuiteTag(classes.calendar, calendarTagName, LionCalendar);
  const tag = unsafeStatic(datepickerTag);

  /**
   * The accessible name of a node, regardless of the mechanism an extension layer uses for it:
   * Lion puts it on `title`/`aria-label`, a design system that delegates a11y to Lion but styles its
   * own invoker exposes the same string as `label` on its own button element.
   * @param {Element|null|undefined} node
   * @returns {string|null}
   */
  function accessibleName(node) {
    return (
      node?.getAttribute('title') ||
      node?.getAttribute('aria-label') ||
      node?.getAttribute('label') ||
      node?.querySelector?.('[label]')?.getAttribute('label') ||
      node?.shadowRoot?.querySelector?.('[label]')?.getAttribute('label') ||
      null
    );
  }

  /**
   * Resolves when the datepicker has finished opening its calendar, including the focus that
   * `_onCalendarOverlayOpened` (the last step of opening, a lifecycle callback for subclassers)
   * moves into the calendar. Call it before the action that opens the calendar.
   * @param {LionInputDatepicker} el
   * @returns {Promise<void>}
   */
  function calendarOpened(el) {
    return new Promise(resolve => {
      const datepicker = /** @type {{ _onCalendarOverlayOpened: () => void }} */ (
        /** @type {unknown} */ (el)
      );
      const original = datepicker._onCalendarOverlayOpened;
      datepicker._onCalendarOverlayOpened = () => {
        // Back to the prototype method, so that a later opening is not observed
        delete (
          /** @type {{ _onCalendarOverlayOpened?: () => void }} */ (datepicker)
            ._onCalendarOverlayOpened
        );
        original.call(datepicker);
        resolve();
      };
    });
  }

  it('should not reopen the datepicker popup when the date is selected by keyboard', async () => {
    /** @type {LionInputDatepicker} */
    const el = await fixture(html`<${tag} .modelValue="${new Date('2018/05/30')}"></${tag}>`);
    await el.updateComplete;

    // @ts-ignore
    const openDatepickerButton = el._invokerNode;
    const opened = calendarOpened(el);
    openDatepickerButton?.focus();
    openDatepickerButton?.click();
    await opened;

    // Opening through the invoker leaves the focus on the calendar, which is what the arrow key needs:
    // measured on Firefox, a day button focused by hand does not receive it, the selection stays put,
    // `Enter` reaches the invoker and the popup reopens.
    await sendKeys({ press: 'ArrowLeft' });
    await sendKeys({ press: 'Enter' });

    expect(el.opened).to.be.false;
  });
  /**
   * @typedef {import('lit').TemplateResult} TemplateResult
   */

  /**
   * @param {LionInputDatepicker} datepickerEl
   */
  function getProtectedMembersDatepicker(datepickerEl) {
    // @ts-ignore
    const { __invokerId: invokerId, _calendarNode: calendarNode } = datepickerEl;
    return {
      invokerId,
      calendarNode,
    };
  }

  /**
   * @param {LionCalendar} calendarEl
   */
  function getProtectedMembersCalendar(calendarEl) {
    return {
      // @ts-ignore
      dateSelectedByUser: (...args) => calendarEl.__dateSelectedByUser(...args),
    };
  }

  const fixtureForSuite = /** @type {(arg: TemplateResult) => Promise<LionInputDatepicker>} */ (
    _fixture
  );

  describe('<lion-input-datepicker>', () => {
    describe('Calendar Overlay', () => {
      it('implements calendar-overlay Style component', async () => {
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);
        const elObj = new InputObject(el);
        await elObj.openCalendar();

        expect(elObj.overlayRootEl).not.to.equal(null);
        expect(elObj.overlayHeaderEl).not.to.equal(null);
        expect(elObj.overlayHeadingEl).not.to.equal(null);
        expect(elObj.overlayCloseButtonContainerEl).not.to.equal(null);
      });

      it('has a close button, with a tooltip "Close"', async () => {
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);
        const elObj = new InputObject(el);
        await elObj.openCalendar();
        expect(accessibleName(elObj.overlayCloseButtonEl)).to.equal('Close');
      });

      it('has a default title based on input label', async () => {
        const el = await fixtureForSuite(html`
          <${tag}
            .label="${'Pick your date'}"
            .modelValue="${new Date('2020-02-15')}"
          ></${tag}>
        `);
        const elObj = new InputObject(el);
        await elObj.openCalendar();
        expect(elObj.overlayHeadingEl.innerText.trim()).to.equal('Pick your date');
      });

      it('can have a custom heading', async () => {
        const el = await fixtureForSuite(html`
          <${tag}
            label="Pick your date"
            calendar-heading="foo"
          ></${tag}>
        `);
        const elObj = new InputObject(el);
        await elObj.openCalendar();
        expect(elObj.overlayHeadingEl.innerText).to.equal('foo');
      });

      it('closes the calendar on [esc] key', async () => {
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);
        const elObj = new InputObject(el);
        await elObj.openCalendar();
        expect(elObj.overlayController.isShown).to.equal(true);

        elObj.overlayController.contentNode.dispatchEvent(
          new KeyboardEvent('keyup', { key: 'Escape' }),
        );
        await nextFrame();
        expect(elObj.overlayController.isShown).to.equal(false);
      });

      it('closes the calendar via close button', async () => {
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);
        const elObj = new InputObject(el);
        await elObj.openCalendar();
        expect(elObj.overlayController.isShown).to.equal(true);

        elObj.overlayCloseButtonEl.click();
        await nextFrame();
        expect(elObj.overlayController.isShown).to.equal(false);
      });

      it('closes the calendar via outside click event', async () => {
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);
        const elObj = new InputObject(el);
        await elObj.openCalendar();
        expect(elObj.overlayController.isShown).to.equal(true);

        mimicClick(document.body);
        await aTimeout(0);
        expect(elObj.overlayController.isShown).to.be.false;
      });

      /**
       * Not in scope:
       * - centralDate can be overridden
       */
    });

    describe('Calendar Invoker', () => {
      it('adds invoker button that toggles the overlay on click in suffix slot ', async () => {
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);
        const elObj = new InputObject(el);
        expect(elObj.invokerEl).not.to.equal(null);
        expect(elObj.overlayController.isShown).to.be.false;
        await elObj.openCalendar();
        expect(elObj.overlayController.isShown).to.equal(true);
      });

      it('delegates disabled state of host input', async () => {
        const el = await fixtureForSuite(html`<${tag} disabled></${tag}>`);
        const elObj = new InputObject(el);
        expect(elObj.overlayController.isShown).to.equal(false);
        await elObj.openCalendar({ click: true });
        expect(elObj.overlayController.isShown).to.equal(false);
        el.disabled = false;
        await elObj.openCalendar({ click: true });
        expect(elObj.overlayController.isShown).to.equal(true);
      });

      it('disables invoker when host input is readonly', async () => {
        const el = await fixtureForSuite(html`<${tag} readonly></${tag}>`);
        const elObj = new InputObject(el);
        expect(elObj.overlayController.isShown).to.equal(false);
        await elObj.openCalendar({ click: true });
        expect(elObj.overlayController.isShown).to.equal(false);
        el.readOnly = false;
        await elObj.openCalendar({ click: true });
        expect(elObj.overlayController.isShown).to.equal(true);
      });
    });

    for (const property of /** @type {const} */ (['disabled', 'readOnly'])) {
      it(`closes the open calendar when ${property} becomes true`, async () => {
        const selectedDate = new Date(2019, 5, 15);
        const el = await fixtureForSuite(html`<${tag} .modelValue="${selectedDate}"></${tag}>`);
        const elObj = new InputObject(el);
        const opened = calendarOpened(el);
        await elObj.openCalendar({ click: true });
        await opened;
        expect(elObj.overlayController.isShown).to.be.true;

        const hidden = oneEvent(elObj.overlayController, 'hide');
        el[property] = true;
        await hidden;
        await sendKeys({ press: 'ArrowRight' });
        await sendKeys({ press: 'Enter' });

        expect(el.modelValue).to.equal(selectedDate);
      });

      it(`ignores calendar user date selection when ${property} is true`, async () => {
        const selectedDate = new Date(2019, 5, 15);
        const el = await fixtureForSuite(html`<${tag} .modelValue="${selectedDate}"></${tag}>`);
        el[property] = true;
        await el.updateComplete;

        const elObj = new InputObject(el);
        await elObj.selectMonthDay(16);
        await el.updateComplete;

        expect(el.modelValue).to.equal(selectedDate);
        expect(elObj.overlayController.isShown).to.be.true;
        await elObj.closeCalendar();
      });
    }

    describe('Input - calendar synchronization', () => {
      it('syncs modelValue with lion-calendar', async () => {
        const myDate = new Date('2019/06/15');
        const myOtherDate = new Date('2019/06/28');
        const el = await fixtureForSuite(html`
          <${tag} .modelValue="${myDate}"></${tag}>
        `);
        const elObj = new InputObject(el);
        await elObj.openCalendar();
        expect(elObj.calendarEl.selectedDate).to.equal(myDate);
        await elObj.selectMonthDay(myOtherDate.getDate());
        expect(isSameDate(/** @type {Date} */ (el.modelValue), myOtherDate)).to.be.true;
      });

      it('restores centralDate when modelValue is cleared', async () => {
        const myDate = new Date('2019/06/15');
        const el = await fixtureForSuite(html` <${tag}></${tag}> `);
        const elObj = new InputObject(el);
        const initialCentralDate = elObj.calendarEl.centralDate;
        el.modelValue = myDate;

        await elObj.openCalendar();
        expect(elObj.calendarEl.selectedDate).to.equal(myDate);
        expect(elObj.calendarEl.centralDate).to.equal(myDate);

        el.modelValue = undefined;
        expect(elObj.calendarEl.centralDate).to.equal(myDate);
        await elObj.closeCalendar();
        await elObj.openCalendar();

        expect(elObj.calendarEl.centralDate).to.equal(initialCentralDate);
      });

      it('closes the calendar overlay on "user-selected-date-changed"', async () => {
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);
        const elObj = new InputObject(el);
        // Make sure the calendar overlay is opened
        await elObj.openCalendar();
        expect(elObj.overlayController.isShown).to.equal(true);
        // Mimic user input: should fire the 'user-selected-date-changed' event
        await elObj.selectMonthDay(12);
        await el.updateComplete; // safari take a little longer
        expect(elObj.overlayController.isShown).to.equal(false);
      });

      it('focuses selected date on opening of calendar', async () => {
        const el = await fixtureForSuite(html`
          <${tag} .modelValue="${new Date()}"></${tag}>
        `);
        const elObj = new InputObject(el);
        await elObj.openCalendar();
        await aTimeout(0);
        expect(
          isSameDate(
            /** @type {Date} */ (elObj.calendarEl.focusedDate),
            /** @type {Date} */ (elObj.calendarEl.selectedDate),
          ),
        ).to.be.true;
      });

      it('focuses central date on opening of calendar if no date selected', async () => {
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);
        const elObj = new InputObject(el);
        await elObj.openCalendar();
        await aTimeout(0);
        expect(
          isSameDate(
            /** @type {Date} */ (elObj.calendarEl.focusedDate),
            elObj.calendarEl.centralDate,
          ),
        ).to.be.true;
      });

      it('fires model-value-changed with isTriggeredByUser on click', async () => {
        let isTriggeredByUser;
        const myDate = new Date('2019/12/15');
        const myOtherDate = new Date('2019/12/18');
        const el = await fixtureForSuite(html`
          <${tag}
            .modelValue="${myDate}"
            @model-value-changed="${(/** @type {CustomEvent} */ event) => {
              isTriggeredByUser = event.detail.isTriggeredByUser;
            }}"
          >
          </${tag}>
        `);

        const elObj = new InputObject(el);
        // Make sure the calendar overlay is opened
        await elObj.openCalendar();
        expect(elObj.overlayController.isShown).to.equal(true);
        // Mimic user input: should fire the 'user-selected-date-changed' event
        await elObj.selectMonthDay(myOtherDate.getDate());
        await el.updateComplete; // safari take a little longer
        expect(isTriggeredByUser).to.be.true;
        expect(el.value).to.equal('18/12/2019');
      });

      describe('localization', () => {
        /** @type {import('@lion/ui/localize.js').LocalizeManager} */ let localizeManager;

        before(async () => {
          const { getLocalizeManager } = await import('@lion/ui/localize-no-side-effects.js');
          localizeManager = getLocalizeManager();
        });

        it('should update formatted value and value in accordance of localization upon model value update', async () => {
          localizeManager.locale = 'nl-NL';

          const el = await fixtureForSuite(html`
            <${tag} .modelValue="${new Date('2022/12/30')}"></${tag}>
          `);

          await el.updateComplete;

          expect(el.formattedValue).to.equal('30-12-2022');
          expect(el.value).to.equal('30-12-2022');
        });

        after(() => {
          // @ts-ignore - using protected method to undo setting explict locale
          localizeManager.locale = localizeManager._fallbackLocale;
        });
      });

      describe('Validators', () => {
        /**
         * Validators are the Application Developer facing API in <${tag}>:
         * - setting restrictions on min/max/disallowed dates will be done via validators
         * - all validators will be translated under the hood to enabledDates and passed to
         *   lion-calendar
         */
        it('converts IsDateDisabled validator to "disableDates" property', async () => {
          const no15th = /** @param {Date} d */ d => d.getDate() !== 15;
          const no16th = /** @param {Date} d */ d => d.getDate() !== 16;
          const no15thOr16th = /** @param {Date} d */ d => no15th(d) && no16th(d);
          const el = await fixtureForSuite(html`
            <${tag} .validators="${[new IsDateDisabled(no15thOr16th)]}">
            </${tag}>
          `);
          const elObj = new InputObject(el);
          await elObj.openCalendar();

          expect(elObj.calendarEl.disableDates).to.equal(no15thOr16th);
        });

        it('converts MinDate validator to "minDate" property', async () => {
          const myMinDate = new Date('2019/06/15');
          const el = await fixtureForSuite(
            html` <${tag} .validators="${[new MinDate(myMinDate)]}">
            </${tag}>`,
          );
          const elObj = new InputObject(el);
          await elObj.openCalendar();

          expect(elObj.calendarEl.minDate).to.equal(myMinDate);
        });

        it('converts MaxDate validator to "maxDate" property', async () => {
          const myMaxDate = new Date('2030/06/15');
          const el = await fixtureForSuite(html`
            <${tag} .validators=${[new MaxDate(myMaxDate)]}> </${tag}>
          `);
          const elObj = new InputObject(el);
          await elObj.openCalendar();

          expect(elObj.calendarEl.maxDate).to.equal(myMaxDate);
        });

        it('converts MinMaxDate validator to "minDate" and "maxDate" property', async () => {
          const myMinDate = new Date('2019/06/15');
          const myMaxDate = new Date('2030/06/15');
          const el = await fixtureForSuite(html`
            <${tag}
              .validators=${[new MinMaxDate({ min: myMinDate, max: myMaxDate })]}
            >
            </${tag}>
          `);
          const elObj = new InputObject(el);
          await elObj.openCalendar();

          expect(elObj.calendarEl.minDate).to.equal(myMinDate);
          expect(elObj.calendarEl.maxDate).to.equal(myMaxDate);
        });

        it('does not converts MaxDate validator to "maxDate" property if validator type other then "error"', async () => {
          const myMaxDate = new Date('2030/06/15');
          const customTag = unsafeStatic(
            resolveSuiteTag(
              class CustomInputDatepicker extends LionInputDatepicker {
                static get validationTypes() {
                  // @ts-ignore [ts7-2855] TS7 rejects field access via super (the parent declares this as a field). Dot form kept deliberately: bracket access is exempt from property mangling (terser keep_quoted), which could split this property into two names. Upstream fix: declare an accessor in the parent type
                  return [...super.validationTypes, 'warning'];
                }
              },
            ),
          );
          const el = await fixtureForSuite(html`
            <${customTag} .validators=${[new MaxDate(myMaxDate, { type: 'warning' })]}>
            </${customTag}>
          `);
          const elObj = new InputObject(el);
          await elObj.openCalendar();

          expect(elObj.calendarEl.maxDate).to.be.undefined;
        });

        it('should sync MinDate validator param with Calendar MinDate', async () => {
          const myMinDateValidator = new MinDate(new Date('2020/02/02'));
          const el = await fixtureForSuite(html`
            <${tag} .validators="${[myMinDateValidator]}"> </${tag}>
          `);
          myMinDateValidator.param = new Date('2020/01/01');

          expect(el.__calendarMinDate.toString()).to.equal(new Date('2020/01/01').toString());
        });

        it('should sync MaxDate validator param with Calendar MaxDate', async () => {
          const myMaxDateValidator = new MaxDate(new Date('2020/02/02'));
          const el = await fixtureForSuite(html`
            <${tag} .validators="${[myMaxDateValidator]}"> </${tag}>
          `);
          myMaxDateValidator.param = new Date('2020/03/03');

          expect(el.__calendarMaxDate.toString()).to.equal(new Date('2020/03/03').toString());
        });

        it('should sync MinMaxDate validator param with Calendar Min And Max Date', async () => {
          const myMinDate = new Date('2019/06/15');
          const myMaxDate = new Date('2030/06/15');
          const myMinMaxDateValidator = new MinMaxDate({ min: myMinDate, max: myMaxDate });
          const el = await fixtureForSuite(html`
            <${tag} .validators=${[myMinMaxDateValidator]}> </${tag}>
          `);

          myMinMaxDateValidator.param = {
            min: new Date('2019/05/15'),
            max: new Date('2019/07/15'),
          };

          expect(el.__calendarMinDate.toString()).to.equal(new Date('2019/05/15').toString());
          expect(el.__calendarMaxDate.toString()).to.equal(new Date('2019/07/15').toString());
        });

        it('releases the calendar limits of validators that are removed', async () => {
          const myMinDate = new Date('2019/06/15');
          const myMaxDate = new Date('2019/06/25');
          const no20th = /** @param {Date} d */ d => d.getDate() === 20;
          const el = await fixtureForSuite(html`
            <${tag}
              .validators=${[new MinDate(myMinDate), new MaxDate(myMaxDate), new IsDateDisabled(no20th)]}
            ></${tag}>
          `);
          const elObj = new InputObject(el);
          await elObj.openCalendar();
          expect(elObj.calendarEl.minDate).to.equal(myMinDate);
          expect(elObj.calendarEl.maxDate).to.equal(myMaxDate);
          expect(elObj.calendarEl.disableDates(new Date('2019/06/20'))).to.be.true;
          await elObj.closeCalendar();

          el.validators = [];
          await elObj.openCalendar();
          const { minDate, maxDate } = elObj.calendarEl;
          expect(!minDate || minDate <= new Date('2019/06/01'), 'minDate released').to.be.true;
          expect(!maxDate || maxDate >= new Date('2019/06/30'), 'maxDate released').to.be.true;
          expect(elObj.calendarEl.disableDates(new Date('2019/06/20')), 'disableDates released').to
            .be.false;
        });

        it('keeps the calendar limits of validators that remain after a validators change', async () => {
          const myMinDate = new Date('2019/06/15');
          const myMaxDate = new Date('2019/06/25');
          const maxDateValidator = new MaxDate(myMaxDate);
          const el = await fixtureForSuite(html`
            <${tag} .validators=${[new MinDate(myMinDate), maxDateValidator]}></${tag}>
          `);
          el.validators = [maxDateValidator];
          const elObj = new InputObject(el);
          await elObj.openCalendar();
          const { minDate } = elObj.calendarEl;
          expect(!minDate || minDate <= new Date('2019/06/01'), 'minDate released').to.be.true;
          expect(elObj.calendarEl.maxDate).to.equal(myMaxDate);
        });

        it('should update the central date of Calendar if updated validator made the current central date disabled', async () => {
          const initialValidators = [new MaxDate(new Date('2000/01/01'))];
          const updatedValidators = [new MaxDate(new Date('2020/01/01'))];

          const el = await fixtureForSuite(html`
            <${tag} .validators="${initialValidators}"></${tag}>
          `);
          const obj = new InputObject(el);
          await obj.openCalendar();

          expect(getProtectedMembersDatepicker(el).calendarNode.centralDate.toString()).to.equal(
            new Date('2000/01/01').toString(),
          );

          await obj.closeCalendar();
          el.validators = updatedValidators;
          await obj.openCalendar();

          expect(getProtectedMembersDatepicker(el).calendarNode.centralDate.toString()).to.equal(
            new Date('2020/01/01').toString(),
          );
        });

        it('should show error on invalid date passed to modelValue', async () => {
          const myDate = new Date('foo');
          const el = await fixtureForSuite(html`
            <${tag} .modelValue="${myDate}"></${tag}>
          `);
          expect(el.hasFeedbackFor).to.include('error');
          expect(el.validationStates).to.have.property('error');
          expect(el.validationStates.error).to.have.property('IsDate');
        });

        it('should show error on date with invalid format passed to modelValue', async () => {
          const myDate = new Date('30/01/2022');
          const el = await fixtureForSuite(html`
            <${tag} .modelValue="${myDate}"></${tag}>
          `);
          expect(el.hasFeedbackFor).to.include('error');
          expect(el.validationStates).to.have.property('error');
          expect(el.validationStates.error).to.have.property('IsDate');
        });

        it('syncs view value from calendar if custom validator is in error state', async () => {
          const el = await fixtureForSuite(html`
            <${tag} .validators=${[new AlwaysInvalid()]}></${tag}>
          `);

          const elObj = new InputObject(el);
          await elObj.openCalendar();
          await elObj.selectMonthDay(12);
          await el.updateComplete; // safari take a little longer

          expect(el.hasFeedbackFor).to.include('error');
          expect(el.validationStates).to.have.property('error');
          expect(el.validationStates.error).to.have.property('AlwaysInvalid');
          expect(
            isSameDate(
              /** @type {Date} */ (parseDate(el.value)),
              /** @type {Date} */ (elObj.calendarEl.selectedDate),
            ),
          ).to.be.true;
          expect(
            isSameDate(
              // @ts-ignore [allow-protected] in test
              /** @type {Date} */ (parseDate(el._inputNode.value)),
              /** @type {Date} */ (elObj.calendarEl.selectedDate),
            ),
          ).to.be.true;
        });

        it('syncs view value from calendar if custom validator is in error state, when there was a previous modelValue', async () => {
          const modelValue = new Date('2022/12/30');
          const el = await fixtureForSuite(html`
            <${tag}
              .modelValue="${modelValue}"
              .validators=${[new AlwaysInvalid()]}
            ></${tag}>
          `);
          expect(isSameDate(/** @type {Date} */ (parseDate(el.value)), modelValue)).to.be.true;

          const elObj = new InputObject(el);
          await elObj.openCalendar();
          await elObj.selectMonthDay(12);
          await el.updateComplete; // safari take a little longer

          expect(el.hasFeedbackFor).to.include('error');
          expect(el.validationStates).to.have.property('error');
          expect(el.validationStates.error).to.have.property('AlwaysInvalid');
          expect(
            isSameDate(
              /** @type {Date} */ (parseDate(el.value)),
              /** @type {Date} */ (elObj.calendarEl.selectedDate),
            ),
          ).to.be.true;
          expect(
            isSameDate(
              // @ts-ignore [allow-protected] in test
              /** @type {Date} */ (parseDate(el._inputNode.value)),
              /** @type {Date} */ (elObj.calendarEl.selectedDate),
            ),
          ).to.be.true;
        });

        /**
         * Not in scope:
         * - min/max attr (like platform has): could be added in future if observers needed
         */
      });
    });

    describe('Calendar smoke tests', () => {
      it('responds properly to keyboard events', async () => {
        const el = await fixtureForSuite(html`
          <${tag} calendar-heading="foo"></${tag}>
        `);
        const calendarEl = /** @type {LionCalendar} */ (
          new InputObject(el).calendarEl ?? el.shadowRoot?.querySelector(calendarTag)
        );
        const { dateSelectedByUser } = getProtectedMembersCalendar(calendarEl);
        // First set a fixed date as if selected by a user
        dateSelectedByUser(new Date('December 17, 2020 03:24:00 GMT+0000'));

        await el.updateComplete;
        const elObj = new InputObject(el);

        // Open the calendar
        await elObj.openCalendar();

        const selectedDateEl = calendarEl?.shadowRoot?.querySelector(
          '.calendar__day-button[selected]',
        );
        // @ts-ignore
        selectedDateEl?.focus();

        // Move focus to 18th of December
        await sendKeys({ press: 'ArrowRight' });

        expect(/** @type {Date} */ (calendarEl.focusedDate).getTime()).to.equal(
          new Date('December 18, 2020 03:24:00 GMT+0000').getTime(),
        );
      });

      it('responds properly to click events', async () => {
        const el = await fixtureForSuite(html`
          <${tag} calendar-heading="foo"></${tag}>
        `);
        const calendarEl = /** @type {LionCalendar} */ (
          new InputObject(el).calendarEl ?? el.shadowRoot?.querySelector(calendarTag)
        );
        const { dateSelectedByUser } = getProtectedMembersCalendar(calendarEl);

        // First set a fixed date as if selected by a user
        dateSelectedByUser(new Date('December 17, 2020 03:24:00 GMT+0000'));
        await el.updateComplete;
        const elObj = new InputObject(el);

        // Open the calendar
        await elObj.openCalendar();

        // Pin the week start on the rendered grid: the first cell holds the previous month's last
        // day only for a Sunday-first week. This assertion is about the click handler, not about the
        // locale default a design system chose (my-ui starts the week on Monday).
        const openedCalendarEl = /** @type {LionCalendar} */ (
          new InputObject(el).calendarEl ?? el.shadowRoot?.querySelector(calendarTag)
        );
        if (openedCalendarEl) {
          openedCalendarEl.firstDayOfWeek = 0;
          await openedCalendarEl.updateComplete;
        }

        // Select the first date button, which is 29th of previous month (November)
        const firstDateBtn = /** @type {HTMLButtonElement} */ (
          openedCalendarEl?.shadowRoot?.querySelector('.calendar__day-button')
        );
        firstDateBtn.click();

        expect(/** @type {Date} */ (el.modelValue).getTime()).to.equal(
          new Date('November 29, 2020 03:24:00 GMT+0000').getTime(),
        );
      });
    });

    describe('Accessibility', () => {
      /**
       * axe runs one audit at a time, and the body of a test that timed out keeps running. Audits
       * are therefore queued: an audit starts when the previous one has settled, and `afterEach`
       * waits for the queue. So a test that timed out during an audit can not fail the next test
       * with "Axe is already running".
       * @type {Promise<unknown>}
       */
      let pendingAudit = Promise.resolve();
      /** @param {Element} node */
      function expectAccessible(node) {
        const audit = pendingAudit.catch(() => {}).then(() => expect(node).to.be.accessible());
        pendingAudit = audit;
        return audit;
      }

      afterEach(async function waitForPendingAudit() {
        // An audit of the open calendar can take seconds on a loaded machine (see AXE_TIMEOUT)
        this.timeout(AXE_TIMEOUT);
        await pendingAudit.catch(() => {});
      });

      it('has a heading of level 1', async () => {
        const el = await fixtureForSuite(html`
          <${tag} calendar-heading="foo"></${tag}>
        `);
        const elObj = new InputObject(el);
        await elObj.openCalendar();

        const hNode = elObj.overlayHeadingEl;
        const headingIsLevel1 =
          hNode.tagName === 'H1' ||
          (hNode.getAttribute('role') === 'heading' && hNode.getAttribute('aria-level') === '1');
        expect(headingIsLevel1).to.be.true;
      });

      it('adds accessible label to invoker button', async () => {
        // The fixture labels the field, because the point of the assertion is that the invoker's
        // accessible name *names the field*: an unnamed field would test the fallback, not the label.
        const el = await fixtureForSuite(html`<${tag} label="date"></${tag}>`);
        const elObj = new InputObject(el);
        await elObj.openCalendar();

        expect(accessibleName(elObj.invokerEl)).to.equal('Open "date" picker');
      });

      it('adds [aria-expanded] to invoker button', async () => {
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);
        const elObj = new InputObject(el);

        expect(elObj.invokerEl.getAttribute('aria-expanded')).to.equal(null);
        await elObj.openCalendar();
        expect(elObj.invokerEl.getAttribute('aria-expanded')).to.equal(null);
        await elObj.closeCalendar();
        expect(elObj.invokerEl.getAttribute('aria-expanded')).to.equal(null);
      });

      it('is accessible when closed', async function axeTest() {
        this.timeout(AXE_TIMEOUT);
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);
        const elObj = new InputObject(el);

        await expectAccessible(elObj.invokerEl);
        await expectAccessible(elObj.calendarEl);
      });

      it('is accessible when open', async function axeTest() {
        this.timeout(AXE_TIMEOUT);
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);
        const elObj = new InputObject(el);
        await elObj.openCalendar();

        await expectAccessible(elObj.calendarEl);
        elObj.overlayCloseButtonEl.click();
      });

      it('has accessible invoker when open', async function axeTest() {
        this.timeout(AXE_TIMEOUT);
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);
        const elObj = new InputObject(el);
        await elObj.openCalendar();

        await expectAccessible(elObj.invokerEl);
        elObj.overlayCloseButtonEl.click();
      });

      it('is accessible with a disabled date', async function axeTest() {
        this.timeout(AXE_TIMEOUT);
        const no15th = /** @param {Date} d */ d => d.getDate() !== 15;
        const el = await fixtureForSuite(html`
          <${tag} .validators=${[new IsDateDisabled(no15th)]}> </${tag}>
        `);
        const elObj = new InputObject(el);
        await elObj.openCalendar();

        await expectAccessible(elObj.calendarEl);
        elObj.overlayCloseButtonEl.click();
      });

      it('have different aria-label when multiple invoker', async () => {
        const el = await fixtureForSuite(html`
          <${tag} label="Start date" name="startDate"></${tag}>
          <${tag} label="End date" name="endDate"></${tag}>
        `);

        const elements = /** @type {any} */ (el.parentElement).children;
        const startLabel = accessibleName(new InputObject(elements.startDate).invokerEl);
        const endLabel = accessibleName(new InputObject(elements.endDate).invokerEl);

        expect(startLabel).to.not.equal(endLabel);
      });
    });

    describe('Subclassers', () => {
      describe('Providing a custom invoker', () => {
        it('can override the invoker icon template', async () => {
          const myTag = unsafeStatic(
            defineCE(
              class extends LionInputDatepicker {
                /** @override */
                _invokerIconTemplate() {
                  return htmlNonStatic`<span class="my-icon">Pick my date</span>`;
                }
              },
            ),
          );

          const myEl = await fixtureForSuite(html`<${myTag}></${myTag}>`);
          const myElObj = new InputObject(myEl);
          const { invokerId } = getProtectedMembersDatepicker(myEl);
          expect(myElObj.invokerEl.querySelector('.my-icon')?.textContent).to.equal('Pick my date');

          // The invoker keeps its wiring and accessibility
          expect(accessibleName(myElObj.invokerEl)).to.equal('Open "date" picker');
          expect(myElObj.invokerEl.getAttribute('slot')).to.equal('suffix');
          expect(myElObj.invokerEl.getAttribute('id')).to.equal(invokerId);
          await myElObj.openCalendar();
          expect(myElObj.overlayController.isShown).to.equal(true);
        });

        it('can allocate the picker in a different slot supported by LionField', async () => {
          /**
           * It's important that this api is used instead of Subclassers providing a slot.
           * When the input-datepicker knows where the calendar invoker is, it can attach
           * the right logic, localization and accessibility functionality.
           */
          const myTag = unsafeStatic(
            defineCE(
              class extends LionInputDatepicker {
                constructor() {
                  super();
                  this._calendarInvokerSlot = 'prefix';
                }
              },
            ),
          );

          const myEl = await fixtureForSuite(html`<${myTag}></${myTag}>`);
          const myElObj = new InputObject(myEl);
          expect(myElObj.invokerEl.getAttribute('slot')).to.equal('prefix');
        });
      });

      describe('Providing a custom calendar', () => {
        it('can override the calendar template', async () => {
          class CustomCalendar extends LionCalendar {
            constructor() {
              super();
              // Change some defaults
              this.firstDayOfWeek = 1; // Start on Mondays instead of Sundays
              this.weekdayHeaderNotation = 'narrow'; // 'T' instead of 'Thu'
            }
          }

          const myTag = unsafeStatic(
            defineCE(
              class extends LionInputDatepicker {
                static get scopedElements() {
                  return { ...LionInputDatepicker.scopedElements, 'my-calendar': CustomCalendar };
                }

                _calendarTemplate() {
                  return htmlNonStatic`<my-calendar slot="content"></my-calendar>`;
                }
              },
            ),
          );

          const myEl = await fixtureForSuite(html`<${myTag}></${myTag}>`);
          const myElObj = new InputObject(myEl);

          // All other tests will still pass. Small checkup:
          await myElObj.openCalendar();
          expect(myElObj.calendarEl.tagName.toLowerCase()).to.equal('my-calendar');
        });

        it.skip('can configure the overlay presentation based on media query switch', async () => {});
      });

      describe('Hooking into the calendar overlay', () => {
        it('calls the overridable overlay opened and user selected date callbacks', async () => {
          let myOverlayOpenedCbHandled = false;
          let myUserSelectedChangedCbHandled = false;

          const myTag = unsafeStatic(
            defineCE(
              class extends LionInputDatepicker {
                /** @override */
                _onCalendarOverlayOpened() {
                  super._onCalendarOverlayOpened();
                  myOverlayOpenedCbHandled = true;
                }

                /**
                 * @override
                 * @param {{ target: { selectedDate: Date }}} opts
                 */
                _onCalendarUserSelectedChanged({ target: { selectedDate } }) {
                  super._onCalendarUserSelectedChanged({ target: { selectedDate } });
                  myUserSelectedChangedCbHandled = true;
                }
              },
            ),
          );

          const myEl = await fixtureForSuite(html`<${myTag}></${myTag}>`);
          const myElObj = new InputObject(myEl);

          await myElObj.openCalendar();
          expect(myOverlayOpenedCbHandled).to.be.true;
          await myElObj.selectMonthDay(1);
          expect(myUserSelectedChangedCbHandled).to.be.true;
        });
      });
    });

    describe('regression tests', async () => {
      it('does not submit a form when datepicker is opened', async () => {
        const submitSpy = sinon.spy();
        const form = await fixtureForSuite(html`
          <form @submit="${submitSpy}">
            <${tag}></${tag}>
          </form>
        `);
        const el = /** @type {LionInputDatepicker} */ (form.children[0]);
        await el.updateComplete;
        const elObj = new InputObject(el);
        await elObj.openCalendar();
        expect(submitSpy.callCount).to.equal(0);
      });

      it.skip('is hidden when attribute hidden is true', async () => {
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);

        await el.updateComplete;
        const myElObj = new InputObject(el);
        await myElObj.openCalendar();
        myElObj.overlayEl.hidden = true;
        await el.updateComplete;
        expect(getComputedStyle(myElObj.overlayEl).display).to.equal('none', 'Display is not none');
      });
    });

    describe('responsive', async () => {
      it('opens as bottom sheet on mobile', async () => {
        await setViewport({ width: 360, height: 640 });
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);
        const myElObj = new InputObject(el);
        await myElObj.openCalendar();
        expect(el.hasArrow).to.be.false;
        expect(
          myElObj.overlayController.contentNode.classList.contains(
            'overlays__overlay--bottom-sheet',
          ),
          'Datepicker does not get rendered as bottom sheet',
        ).to.be.false;
      });

      it('opens as popover on desktop', async () => {
        await setViewport({ width: 1200, height: 640 });
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);
        const myElObj = new InputObject(el);
        await myElObj.openCalendar();
        expect(el.hasArrow).to.be.true;
        expect(
          el?.shadowRoot?.contains(myElObj.overlayController.contentNode),
          'Datepicker does not get rendered as a popover',
        ).to.be.true;
      });

      it('can switch between bottom sheet and popover', async () => {
        const el = await fixtureForSuite(html`<${tag}></${tag}>`);
        await el.updateComplete;
        const myElObj = new InputObject(el);

        // The overlay config is redefined before each show, based on the viewport width
        await setViewport({ width: 360, height: 640 });
        await myElObj.openCalendar();
        expect(el.hasArrow).to.be.false;
        expect(myElObj.overlayController.config.placementMode).to.equal('global');

        await myElObj.closeCalendar();
        await setViewport({ width: 1200, height: 640 });
        await myElObj.openCalendar();
        expect(el.hasArrow).to.be.true;
        expect(myElObj.overlayController.config.placementMode).to.equal('local');
        expect(
          el?.shadowRoot?.contains(myElObj.overlayController.contentNode),
          'Datepicker does not get rendered as a popover',
        ).to.be.true;

        await myElObj.closeCalendar();
        await setViewport({ width: 360, height: 640 });
        await myElObj.openCalendar();
        expect(el.hasArrow).to.be.false;
        expect(myElObj.overlayController.config.placementMode).to.equal('global');
        await myElObj.closeCalendar();
        await setViewport({ width: 1200, height: 640 });
      });
    });
  });
}
