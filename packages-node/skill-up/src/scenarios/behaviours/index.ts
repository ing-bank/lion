/**
 * The registry of per-use-case behaviour entries. Every `use-case/*` scenario derived from the docs must
 * have exactly one entry here: `useCaseBehaviourFor` throws for a name without one, so a new documented
 * section cannot be derived without its behaviour (see `useCaseBehaviour.ts`).
 *
 * One file per component (`<unit>.ts`), one entry per `## ` section of that component's use-cases.md. A
 * section may also be covered by a behaviour that another file already owns (N:1), so a name is only ever
 * listed once; a duplicate throws at load.
 */
import type { UseCaseBehaviour } from './types.ts';

import { accordionBehaviours } from './accordion.ts';
import { buttonBehaviours } from './button.ts';
import { calendarBehaviours } from './calendar.ts';
import { checkboxGroupBehaviours } from './checkbox-group.ts';
import { collapsibleBehaviours } from './collapsible.ts';
import { comboboxBehaviours } from './combobox.ts';
import { dialogBehaviours } from './dialog.ts';
import { drawerBehaviours } from './drawer.ts';
import { fieldsetBehaviours } from './fieldset.ts';
import { formBehaviours } from './form.ts';
import { iconBehaviours } from './icon.ts';
import { inputAmountDropdownBehaviours } from './input-amount-dropdown.ts';
import { inputAmountBehaviours } from './input-amount.ts';
import { inputDatepickerBehaviours } from './input-datepicker.ts';
import { inputDateBehaviours } from './input-date.ts';
import { inputEmailBehaviours } from './input-email.ts';
import { inputFileBehaviours } from './input-file.ts';
import { inputIbanBehaviours } from './input-iban.ts';
import { inputRangeBehaviours } from './input-range.ts';
import { inputStepperBehaviours } from './input-stepper.ts';
import { inputTelDropdownBehaviours } from './input-tel-dropdown.ts';
import { inputTelBehaviours } from './input-tel.ts';
import { inputBehaviours } from './input.ts';
import { listboxBehaviours } from './listbox.ts';
import { localizeBehaviours } from './localize.ts';
import { menuBehaviours } from './menu.ts';
import { overlaysBehaviours } from './overlays.ts';
import { paginationBehaviours } from './pagination.ts';
import { radioGroupBehaviours } from './radio-group.ts';
import { selectRichBehaviours } from './select-rich.ts';
import { selectBehaviours } from './select.ts';
import { stepsBehaviours } from './steps.ts';
import { switchBehaviours } from './switch.ts';
import { tabsBehaviours } from './tabs.ts';
import { textareaBehaviours } from './textarea.ts';
import { tooltipBehaviours } from './tooltip.ts';

const FILES: Record<string, UseCaseBehaviour>[] = [
  accordionBehaviours,
  buttonBehaviours,
  calendarBehaviours,
  checkboxGroupBehaviours,
  collapsibleBehaviours,
  comboboxBehaviours,
  dialogBehaviours,
  drawerBehaviours,
  fieldsetBehaviours,
  formBehaviours,
  iconBehaviours,
  inputAmountDropdownBehaviours,
  inputAmountBehaviours,
  inputDatepickerBehaviours,
  inputDateBehaviours,
  inputEmailBehaviours,
  inputFileBehaviours,
  inputIbanBehaviours,
  inputRangeBehaviours,
  inputStepperBehaviours,
  inputTelDropdownBehaviours,
  inputTelBehaviours,
  inputBehaviours,
  listboxBehaviours,
  localizeBehaviours,
  menuBehaviours,
  overlaysBehaviours,
  paginationBehaviours,
  radioGroupBehaviours,
  selectRichBehaviours,
  selectBehaviours,
  stepsBehaviours,
  switchBehaviours,
  tabsBehaviours,
  textareaBehaviours,
  tooltipBehaviours,
];

/** Every use-case name with a behaviour entry, to its entry. */
export const USE_CASE_BEHAVIOURS: Record<string, UseCaseBehaviour> = {};
for (const file of FILES) {
  for (const [name, entry] of Object.entries(file)) {
    if (name in USE_CASE_BEHAVIOURS) {
      throw new Error(`behaviour entry "${name}" is declared twice`);
    }
    USE_CASE_BEHAVIOURS[name] = entry;
  }
}

/** The behaviour entry of a derived use case. Throws when the section has none, so none can be skipped. */
export function useCaseBehaviourFor(name: string): UseCaseBehaviour {
  const entry = USE_CASE_BEHAVIOURS[name];
  if (!entry) {
    throw new Error(
      `${name} has no behaviour entry: write one in src/scenarios/behaviours/<unit>.ts (a check, or a marked minimum)`,
    );
  }
  return entry;
}
