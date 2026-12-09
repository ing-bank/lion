/**
 * Behaviour entries for the documented use cases of `lion-tabs`
 * (`docs/components/tabs/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const tabsBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Selected Index" (use-cases.md:21)
  'use-case/tabs--selected-index': {
    kind: 'behaviour',
    documented:
      'setting selectedIndex selects the tab at that index and shows its panel, and only that tab and panel are selected',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const tabs = documented.tabs;
      const panels = documented.panels;
      expect(tabs.length, 'the tabs group has tabs').to.be.above(1);
      const selectedTabs = () => tabs.map((tab, i) => (tab.hasAttribute('selected') ? i : -1)).filter(i => i >= 0);
      const expectSelected = (index, message) => {
        expect(documented.selectedIndex, message).to.equal(index);
        expect(selectedTabs(), message).to.deep.equal([index]);
        expect(panels[index].hasAttribute('selected'), `${message}: its panel is shown`).to.equal(true);
        expect(
          panels.filter(panel => panel.hasAttribute('selected')).length,
          `${message}: only one panel is shown`,
        ).to.equal(1);
      };

      expectSelected(documented.selectedIndex, 'the initial selectedIndex selects its tab and panel');

      const other = (documented.selectedIndex + 1) % tabs.length;
      documented.selectedIndex = other;
      await settle();
      expectSelected(other, 'setting selectedIndex selects that tab and panel');
    },
  },

  // docs: "## Slots Order" (use-cases.md:36)
  'use-case/tabs--slots-order': {
    kind: 'behaviour',
    documented:
      'tab and panel slots are paired by DOM order, so the nth tab selects the nth panel when clicked',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const tabs = documented.tabs;
      const panels = documented.panels;
      expect(tabs.length, 'the tabs group has tabs').to.be.above(1);
      expect(panels.length, 'each tab has a panel').to.equal(tabs.length);

      for (let i = 0; i < tabs.length; i += 1) {
        if (tabs[i].disabled) continue;
        tabs[i].click();
        await settle();
        expect(documented.selectedIndex, `tab ${i + 1} selects index ${i}`).to.equal(i);
        expect(panels[i].hasAttribute('selected'), `tab ${i + 1} shows panel ${i + 1}`).to.equal(true);
      }
    },
  },

  // docs: "## Disabled tabs" (use-cases.md:53). The section says arrow keys skip disabled tabs and
  // also says they do not cycle from last to first; only the skipping is asserted (see report).
  'use-case/tabs--disabled-tabs': {
    kind: 'behaviour',
    documented:
      'a click on a disabled tab does not select it, and ArrowRight from an enabled tab skips the disabled tabs after it',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const tabs = documented.tabs;
      const disabledIndexes = tabs.map((tab, i) => (tab.disabled ? i : -1)).filter(i => i >= 0);
      expect(disabledIndexes.length, 'the tabs group has a disabled tab').to.be.above(0);
      const firstDisabled = disabledIndexes[0];

      const before = documented.selectedIndex;
      tabs[firstDisabled].click();
      await settle();
      expect(documented.selectedIndex, 'a click on a disabled tab selects nothing').to.equal(before);

      const enabled = tabs.map((tab, i) => i).filter(i => !tabs[i].disabled);
      const start = enabled.filter(i => i < firstDisabled).pop();
      expect(start, 'an enabled tab comes before the first disabled tab').to.not.equal(undefined);
      const expectedNext = enabled.find(i => i > start);
      expect(expectedNext, 'an enabled tab comes after the disabled tabs').to.not.equal(undefined);

      documented.selectedIndex = start;
      await settle();
      tabs[start].dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowRight', bubbles: true }));
      await settle();
      expect(documented.selectedIndex, 'ArrowRight skips the disabled tabs').to.equal(expectedNext);
    },
  },

  // docs: "## Nesting tabs" (use-cases.md:78)
  'use-case/tabs--nesting-tabs': {
    kind: 'behaviour',
    documented:
      'a lion-tabs nested in a panel works on its own: selecting one of its tabs leaves the outer selectedIndex unchanged',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const nested = within(documented, 'lion-tabs')[0];
      expect(nested, 'a lion-tabs is nested in a panel').to.not.equal(undefined);
      await nested.updateComplete;
      await settle();
      const innerTabs = nested.tabs;
      expect(innerTabs.length, 'the nested tabs group has tabs').to.be.above(1);

      const outerBefore = documented.selectedIndex;
      const target = (nested.selectedIndex + 1) % innerTabs.length;
      innerTabs[target].click();
      await settle();
      expect(nested.selectedIndex, 'a click selects a tab of the nested group').to.equal(target);
      expect(documented.selectedIndex, 'the outer group keeps its selected tab').to.equal(outerBefore);
    },
  },

  // docs: "## Distribute New Elements" (use-cases.md:107). The docs add a tab button and a panel to the
  // lion-tabs as DOM children; the check does the same.
  'use-case/tabs--distribute-new-elements': {
    kind: 'behaviour',
    documented:
      'a tab button and a panel, each with its slot, appended to a lion-tabs become a tab that selects its panel when clicked',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const before = documented.tabs.length;
      const tab = document.createElement('button');
      tab.setAttribute('slot', 'tab');
      tab.textContent = 'added tab';
      const panel = document.createElement('p');
      panel.setAttribute('slot', 'panel');
      panel.textContent = 'added panel';
      documented.append(tab, panel);
      await settle();

      expect(documented.tabs.length, 'the appended tab is registered').to.equal(before + 1);
      expect(documented.panels.length, 'the appended panel is registered').to.equal(before + 1);
      tab.click();
      await settle();
      expect(documented.selectedIndex, 'clicking the appended tab selects it').to.equal(before);
      expect(panel.hasAttribute('selected'), 'the appended panel is shown').to.equal(true);
    },
  },
};
