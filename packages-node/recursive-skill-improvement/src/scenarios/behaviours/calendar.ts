/**
 * Behaviour entries for the documented use cases of `lion-calendar`
 * (`docs/components/calendar/use-cases.md`). One entry per `## ` section.
 *
 * The day buttons and the navigation buttons live in the calendar's own shadow root, so the checks
 * search `documented.shadowRoot`.
 */
import type { UseCaseBehaviour } from './types.ts';

export const calendarBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Selected date" (use-cases.md:20)
  'use-case/calendar--selected-date': {
    kind: 'behaviour',
    documented:
      'selectedDate is the date marked as selected (aria-pressed), and clicking an enabled day in view selects it',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const sameDay = (a, b) =>
        a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
      const shadow = documented.shadowRoot;
      expect(documented.selectedDate, 'the calendar has a selectedDate').to.be.instanceOf(Date);

      const days = within(shadow, '.calendar__day-button');
      expect(days.length, 'the month view renders day buttons').to.be.above(0);
      for (const day of days) {
        const isSelected = sameDay(day.date, documented.selectedDate);
        expect(day.getAttribute('aria-pressed') === 'true', 'only the selectedDate is marked as selected').to.equal(
          isSelected,
        );
      }

      const target = days.find(
        day => day.getAttribute('aria-disabled') === 'false' && !sameDay(day.date, documented.selectedDate),
      );
      expect(target, 'an enabled day in view can be selected').to.not.equal(undefined);
      const picked = target.date;
      target.click();
      await settle();

      expect(sameDay(documented.selectedDate, picked), 'clicking a day selects it').to.equal(true);
      const after = within(shadow, '.calendar__day-button').find(day => sameDay(day.date, picked));
      expect(after.getAttribute('aria-pressed'), 'the clicked day is marked as selected').to.equal('true');
    },
  },

  // docs: "## Central Date" (use-cases.md:40)
  'use-case/calendar--central-date': {
    kind: 'behaviour',
    documented:
      'centralDate is the day keyboard focus lands on, the next and previous buttons move it one month, and selecting a day moves it to that day',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const sameDay = (a, b) =>
        a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
      const monthIndex = d => d.getFullYear() * 12 + d.getMonth();
      const shadow = documented.shadowRoot;
      expect(documented.centralDate, 'the calendar has a centralDate').to.be.instanceOf(Date);

      const focusable = within(shadow, '.calendar__day-button[tabindex="0"]');
      expect(focusable.length, 'exactly one day is keyboard-focusable').to.equal(1);
      expect(sameDay(focusable[0].date, documented.centralDate), 'the focusable day is the centralDate').to.equal(
        true,
      );

      const before = documented.centralDate;
      // The MONTH navigation: LionCalendar renders the year navigation first, so the first next/previous button
      // in the shadow root moves the date by twelve months (measured: 12 instead of 1 in 3 of 3 samples).
      const monthNav = within(shadow, '.calendar__navigation__month')[0];
      expect(monthNav, 'the calendar renders a month navigation').to.not.equal(undefined);
      const nav = [
        { direction: 1, button: within(monthNav, '.calendar__next-button')[0] },
        { direction: -1, button: within(monthNav, '.calendar__previous-button')[0] },
      ].find(entry => entry.button && !entry.button.disabled);
      expect(nav, 'a month navigation button is enabled').to.not.equal(undefined);
      nav.button.click();
      await settle();
      expect(monthIndex(documented.centralDate) - monthIndex(before), 'the navigation button moves centralDate by one month').to.equal(
        nav.direction,
      );

      const inMonth = within(shadow, '.calendar__day-button').find(
        day => day.getAttribute('aria-disabled') === 'false' && day.hasAttribute('current-month'),
      );
      expect(inMonth, 'an enabled day of the current month is in view').to.not.equal(undefined);
      const picked = inMonth.date;
      inMonth.click();
      await settle();
      expect(sameDay(documented.centralDate, picked), 'selecting a day moves centralDate to it').to.equal(
        true,
      );
    },
  },

  // docs: "## Controlling focus" (use-cases.md:69)
  'use-case/calendar--controlling-focus': {
    kind: 'behaviour',
    documented:
      'focusDate, focusSelectedDate and focusCentralDate move keyboard focus to the matching day in the grid',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const sameDay = (a, b) =>
        a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
      const shadow = documented.shadowRoot;
      const focusedDay = () => shadow.activeElement;
      const c = documented.centralDate;

      const target = new Date(c.getFullYear(), c.getMonth(), c.getDate() + 3);
      await documented.focusDate(target);
      await settle();
      expect(focusedDay()?.classList.contains('calendar__day-button'), 'focusDate focuses a day').to.equal(true);
      expect(sameDay(focusedDay().date, target), 'focusDate focuses the given date').to.equal(true);
      expect(sameDay(documented.centralDate, target), 'focusing a date moves the centralDate to it').to.equal(
        true,
      );

      const selected = new Date(c.getFullYear(), c.getMonth(), c.getDate() - 10);
      documented.selectedDate = selected;
      await documented.focusSelectedDate();
      await settle();
      expect(sameDay(focusedDay().date, selected), 'focusSelectedDate focuses the selectedDate').to.equal(true);

      const central = new Date(c.getFullYear(), c.getMonth(), c.getDate() + 1);
      documented.centralDate = central;
      await settle();
      documented.focusCentralDate();
      await settle();
      expect(sameDay(focusedDay().date, central), 'focusCentralDate focuses the centralDate').to.equal(true);
    },
  },

  // docs: "## Limiting selectable values" (use-cases.md:117)
  'use-case/calendar--limiting-selectable-values': {
    kind: 'behaviour',
    documented:
      'dates before minDate, after maxDate and matched by disableDates are disabled, and the find*EnabledDate helpers return enabled dates',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const key = d => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
      const c = documented.centralDate;
      const min = new Date(c.getFullYear(), c.getMonth(), c.getDate() - 3);
      const max = new Date(c.getFullYear(), c.getMonth(), c.getDate() + 5);
      const weekend = d => d.getDay() === 0 || d.getDay() === 6;
      documented.minDate = min;
      documented.maxDate = max;
      documented.disableDates = weekend;
      await settle();

      const enabled = d => key(d) >= key(min) && key(d) <= key(max) && !weekend(d);
      const days = within(documented.shadowRoot, '.calendar__day-button');
      expect(days.length, 'the month view renders day buttons').to.be.above(0);
      for (const day of days) {
        expect(day.getAttribute('aria-disabled') === 'false', `${day.date.toDateString()} is enabled only inside the limits`).to.equal(
          enabled(day.date),
        );
      }

      const next = documented.findNextEnabledDate(c);
      expect(enabled(next), 'findNextEnabledDate returns an enabled date').to.equal(true);
      expect(next.getTime(), 'findNextEnabledDate looks forward').to.be.above(c.getTime());
      const previous = documented.findPreviousEnabledDate(c);
      expect(enabled(previous), 'findPreviousEnabledDate returns an enabled date').to.equal(true);
      expect(previous.getTime(), 'findPreviousEnabledDate looks backward').to.be.below(c.getTime());
      expect(enabled(documented.findNearestEnabledDate(c)), 'findNearestEnabledDate returns an enabled date').to.equal(
        true,
      );
    },
  },
};
