/**
 * Behaviour entries for the documented use cases of the overlay system
 * (`docs/fundamentals/systems/overlays/use-cases.md`). One entry per `## ` section.
 *
 * The produced component is the one the scenario asks for, so overlay behaviour is found on it or on an
 * element inside its shadow root: an overlay is any element with a boolean `opened` and a `toggle()`
 * (what OverlayMixin provides). The invoker is the `[slot="invoker"]` child and the content the
 * `[slot="content"]` child, both as the docs place them. Shown-ness is read from layout (a node with
 * client rects is displayed), so it holds for global and local placement alike.
 */
import type { UseCaseBehaviour } from './types.ts';

export const overlaysBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## OverlayController" (use-cases.md:55). The controller's toggle() shows and hides the content.
  // The controller marks the shown content with `data-open` (set on show, removed on hide), which is the
  // only public-by-DOM signal of its state, so the check counts marked nodes; global content is moved to
  // the document body, so both the produced component and the document are searched.
  'use-case/overlays--overlaycontroller': {
    kind: 'behaviour',
    documented:
      'clicking the invoker of an overlay shows its content and a second click hides it again (OverlayController.toggle)',
    check: async ({ all, settle, expect }) => {
      await settle();
      const invoker = all('button')[0];
      expect(invoker, 'the overlay has an invoker button').to.not.equal(undefined);
      const shownCount = () =>
        new Set([...all('[data-open]'), ...document.querySelectorAll('[data-open]')]).size;
      const closed = shownCount();

      invoker.click();
      await settle();
      expect(shownCount(), 'the first click shows the overlay content').to.be.above(closed);

      invoker.click();
      await settle();
      expect(shownCount(), 'the second click hides the overlay content again').to.equal(closed);
    },
  },

  // docs: "## Configuration" (use-cases.md:81). The configuration decides where the content is placed:
  // global content is rendered at the document (body), local content next to its invoker.
  'use-case/overlays--configuration': {
    kind: 'behaviour',
    documented:
      'an overlay configured with a placementMode is placed as configured: global placement applies the global container and local placement does not',
    check: async ({ el, all, settle, expect }) => {
      await settle();
      const overlay = [el, ...all('*')].find(
        node => typeof node.opened === 'boolean' && typeof node.toggle === 'function',
      );
      expect(overlay, 'an overlay is rendered').to.not.equal(undefined);
      expect(overlay.config?.placementMode, 'the overlay is configured with a placementMode').to.be.oneOf(
        ['global', 'local'],
      );
      const invoker = all('[slot="invoker"]')[0];
      const content = all('[slot="content"]')[0];
      expect(invoker, 'the overlay has an invoker').to.not.equal(undefined);

      invoker.click();
      await settle();
      expect(overlay.opened, 'the overlay opens').to.equal(true);
      expect(content.getClientRects().length, 'the content is displayed').to.be.above(0);

      // Global placement applies the global container class to the content wrapper (local does not). The
      // docs' 'at the bottom of body' is not a DOM location in this implementation (the wrapper is inserted
      // where the content slot is), so the applied placement class is what is observable.
      const wrapper = all('[data-id="content-wrapper"]')[0];
      expect(wrapper, 'the overlay renders a content wrapper').to.not.equal(undefined);
      const isGlobal = wrapper.classList.contains('overlays__overlay-container');
      expect(
        isGlobal,
        'global placement applies the global container, local placement does not',
      ).to.equal(overlay.config.placementMode === 'global');
    },
  },

  // docs: "## Opened state" (use-cases.md:395). `opened` reflects whether the content is displayed, and
  // `opened-changed` fires whenever it toggles.
  'use-case/overlays--opened-state': {
    kind: 'behaviour',
    documented:
      'the opened property reflects whether the content is displayed and opened-changed is dispatched whenever it toggles',
    check: async ({ el, all, settle, expect }) => {
      await settle();
      const overlay = [el, ...all('*')].find(
        node => typeof node.opened === 'boolean' && typeof node.toggle === 'function',
      );
      expect(overlay, 'an overlay is rendered').to.not.equal(undefined);
      const invoker = all('[slot="invoker"]')[0];
      const content = all('[slot="content"]')[0];
      const shown = () => content.getClientRects().length > 0;
      expect(overlay.opened, 'the overlay starts closed').to.equal(false);
      expect(shown(), 'the content starts hidden').to.equal(false);

      const changes = [];
      overlay.addEventListener('opened-changed', event => changes.push(event.detail.opened));

      invoker.click();
      await settle();
      expect(overlay.opened, 'the invoker opens the overlay').to.equal(true);
      expect(shown(), 'opened true means the content is displayed').to.equal(true);

      overlay.opened = false;
      await settle();
      expect(shown(), 'opened false means the content is hidden').to.equal(false);
      expect(changes, 'opened-changed fired for each toggle').to.deep.equal([true, false]);
    },
  },

  // docs: "## Intercepting open/close" (use-cases.md:435). Calling preventDefault on before-opened or
  // before-closed keeps the overlay in its state.
  'use-case/overlays--intercepting-open-close': {
    kind: 'behaviour',
    documented:
      'preventDefault on before-opened keeps the overlay closed and on before-closed keeps it open',
    check: async ({ el, all, settle, expect }) => {
      await settle();
      const overlay = [el, ...all('*')].find(
        node => typeof node.opened === 'boolean' && typeof node.toggle === 'function',
      );
      expect(overlay, 'an overlay is rendered').to.not.equal(undefined);
      const invoker = all('[slot="invoker"]')[0];
      const content = all('[slot="content"]')[0];
      const shown = () => content.getClientRects().length > 0;

      let blocking = true;
      const intercept = event => {
        if (blocking) event.preventDefault();
      };
      overlay.addEventListener('before-opened', intercept);
      overlay.addEventListener('before-closed', intercept);

      invoker.click();
      await settle();
      expect(overlay.opened, 'a prevented open leaves the overlay closed').to.equal(false);
      expect(shown(), 'a prevented open leaves the content hidden').to.equal(false);

      blocking = false;
      invoker.click();
      await settle();
      expect(overlay.opened, 'an open that is not prevented opens the overlay').to.equal(true);

      blocking = true;
      invoker.click();
      await settle();
      expect(overlay.opened, 'a prevented close leaves the overlay open').to.equal(true);
      expect(shown(), 'a prevented close leaves the content displayed').to.equal(true);

      blocking = false;
      invoker.click();
      await settle();
      expect(overlay.opened, 'a close that is not prevented closes the overlay').to.equal(false);
    },
  },

  // docs: "## OverlayMixin" (use-cases.md:485). A web component using OverlayMixin renders the invoker
  // and content slots (the content inside #overlay-content-node-wrapper) and toggles its content when
  // the invoker is clicked.
  'use-case/overlays--overlaymixin': {
    kind: 'behaviour',
    documented:
      'an OverlayMixin element renders the invoker and content slots in #overlay-content-node-wrapper and its invoker toggles the content',
    check: async ({ el, all, settle, expect }) => {
      await settle();
      const overlay = [el, ...all('*')].find(
        node => typeof node.opened === 'boolean' && typeof node.toggle === 'function',
      );
      expect(overlay, 'an OverlayMixin element is rendered').to.not.equal(undefined);
      expect(all('slot[name="invoker"]').length, 'the render has an invoker slot').to.be.above(0);
      expect(all('slot[name="content"]').length, 'the render has a content slot').to.be.above(0);
      expect(
        all('#overlay-content-node-wrapper').length,
        'the content slot is inside #overlay-content-node-wrapper',
      ).to.be.above(0);

      const invoker = all('[slot="invoker"]')[0];
      const content = all('[slot="content"]')[0];
      invoker.click();
      await settle();
      expect(overlay.opened, 'the invoker opens the overlay').to.equal(true);
      expect(content.getClientRects().length, 'the content is displayed').to.be.above(0);
      invoker.click();
      await settle();
      expect(overlay.opened, 'the invoker closes the overlay again').to.equal(false);
    },
  },

  // docs: "## OverlaysManager" (use-cases.md:542). Opening an overlay with isBlocking hides the other
  // shown overlays; closing it makes them available (shown again) without the user re-opening them.
  'use-case/overlays--overlaysmanager': {
    kind: 'behaviour',
    documented:
      'opening an overlay with isBlocking hides the other shown overlays, and closing it shows them again',
    check: async ({ el, all, settle, expect }) => {
      await settle();
      const overlays = [el, ...all('*')].filter(
        node => typeof node.opened === 'boolean' && typeof node.toggle === 'function',
      );
      expect(overlays.length, 'two overlays are rendered').to.be.above(1);
      const blocking = overlays.find(node => node.config?.isBlocking === true);
      expect(blocking, 'one overlay is configured with isBlocking').to.not.equal(undefined);
      const other = overlays.find(node => node !== blocking);

      other.opened = true;
      await settle();
      expect(other.opened, 'the other overlay opens').to.equal(true);

      blocking.opened = true;
      await settle();
      expect(blocking.opened, 'the blocking overlay opens').to.equal(true);
      expect(other.opened, 'the blocking overlay hides the other overlay').to.equal(false);

      blocking.opened = false;
      await settle();
      expect(other.opened, 'the other overlay is available again once the blocking one closes').to.equal(
        true,
      );
    },
  },

  // docs: "## Local Backdrop" (use-cases.md:588). A backdrop node passed in the configuration is the one
  // the controller shows when a local overlay opens and hides when it closes (its animation-in class is
  // added on show and removed on hide).
  'use-case/overlays--local-backdrop': {
    kind: 'behaviour',
    documented:
      'a backdrop passed to a local overlay is the node the controller animates in when the overlay opens and out when it closes',
    check: async ({ el, all, settle, expect }) => {
      await settle();
      const overlay = [el, ...all('*')].find(
        node => typeof node.opened === 'boolean' && typeof node.toggle === 'function',
      );
      expect(overlay, 'an overlay is rendered').to.not.equal(undefined);
      const invoker = all('[slot="invoker"]')[0];
      const backdrop = all('[slot="backdrop"]')[0];
      expect(backdrop, 'the overlay has a backdrop slot').to.not.equal(undefined);
      const animatingIn = () => backdrop.classList.contains('overlays__backdrop--animation-in');
      expect(animatingIn(), 'the backdrop starts without the show animation').to.equal(false);

      invoker.click();
      // Local placement waits for popper before the overlay reports shown, so poll for the open state.
      for (let i = 0; i < 20 && !overlay.opened; i += 1) {
        await settle();
      }
      expect(overlay.opened, 'the invoker opens the overlay').to.equal(true);
      expect(animatingIn(), 'the passed backdrop is shown with the overlay').to.equal(true);

      invoker.click();
      for (let i = 0; i < 20 && overlay.opened; i += 1) {
        await settle();
      }
      expect(overlay.opened, 'the invoker closes the overlay').to.equal(false);
      expect(animatingIn(), 'the passed backdrop is hidden with the overlay').to.equal(false);
    },
  },

  // docs: "## Local overlay with an arrow" (use-cases.md:648). ArrowMixin renders an arrow for a local
  // overlay; once open the arrow has a size and sits against the content, on the side popper places it.
  'use-case/overlays--local-overlay-with-an-arrow': {
    kind: 'behaviour',
    documented:
      'a local overlay with ArrowMixin renders an arrow that, once the overlay is open, is displayed right against its content',
    check: async ({ el, all, settle, expect }) => {
      await settle();
      const overlay = [el, ...all('*')].find(
        node => typeof node.opened === 'boolean' && typeof node.toggle === 'function',
      );
      expect(overlay, 'an overlay is rendered').to.not.equal(undefined);
      const invoker = all('[slot="invoker"]')[0];
      const content = all('[slot="content"]')[0];
      const arrow = all('[data-popper-arrow]')[0];
      expect(arrow, 'ArrowMixin renders an arrow').to.not.equal(undefined);

      invoker.click();
      // Local placement waits for popper before the overlay reports shown, so poll for the open state.
      for (let i = 0; i < 20 && !overlay.opened; i += 1) {
        await settle();
      }
      expect(overlay.opened, 'the invoker opens the overlay').to.equal(true);
      const arrowBox = arrow.getBoundingClientRect();
      expect(arrowBox.width, 'the arrow is displayed').to.be.above(0);
      expect(arrowBox.height, 'the arrow is displayed').to.be.above(0);

      const contentBox = content.getBoundingClientRect();
      const gaps = [
        arrowBox.top - contentBox.bottom,
        contentBox.top - arrowBox.bottom,
        arrowBox.left - contentBox.right,
        contentBox.left - arrowBox.right,
      ].map(Math.abs);
      expect(Math.min(...gaps), 'the arrow sits against the content').to.be.below(4);
    },
  },
};
