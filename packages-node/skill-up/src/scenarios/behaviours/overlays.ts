/**
 * Behaviour entries for the documented use cases of the overlay system
 * (`docs/fundamentals/systems/overlays/use-cases.md`). One entry per `## ` section.
 *
 * The OverlayController, intercepting and OverlayMixin sections moved out of use-cases.md (to controller.md and
 * extensions.md): they describe the API the application and the subclasser use, not configured consumer behaviour,
 * so they carry no entry here. Their sections still exist in the system docs.
 *
 * The produced component is the one the scenario asks for, so overlay behaviour is found on it or on an
 * element inside its shadow root: an overlay is any element with a boolean `opened` and a `toggle()`
 * (what OverlayMixin provides). The invoker is the `[slot="invoker"]` child and the content the
 * `[slot="content"]` child, both as the docs place them. Shown-ness is read from layout (a node with
 * client rects is displayed), so it holds for global and local placement alike.
 */
import type { UseCaseBehaviour } from './types.ts';

export const overlaysBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Configuration" (use-cases.md:55). The configuration decides where the content is placed:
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

  // docs: "## Opened state" (use-cases.md:369). `opened` reflects whether the content is displayed, and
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

  // docs: "## OverlaysManager" (use-cases.md:409). Opening an overlay with isBlocking hides the other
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

  // docs: "## Local Backdrop" (use-cases.md:455). A backdrop node passed in the configuration is the one
  // the controller shows when a local overlay opens and hides when it closes (its animation-in class is
  // added on show and removed on hide).
  'use-case/overlays--local-backdrop': {
    kind: 'behaviour',
    documented:
      'a backdrop passed to a local overlay is the node the controller animates in when the overlay opens and out when it closes',
    // The docs give two routes: "pass your backdropNode as a configuration parameter" (prose), and a child with
    // slot="backdrop" that the component's CONSUMER inserts (example). Either way the passed node ends up as the
    // controller's config.backdropNode (OverlayMixin hands a slotted backdrop over as backdropNode), so that is where
    // the check looks. The old check looked only for a [slot="backdrop"] element and mounted the component with no
    // children, so the config route failed, and so did a component that declares a backdrop slot for its consumer.
    // When the produced component declares such a slot and nothing fills it, it is mounted again the way a consumer
    // uses it, with a child in that slot (and in its invoker/content slots, when it declares those empty too).
    // controller.backdropNode is NOT used: without a passed node the controller may create its own.
    check: async ({ el, settle, expect }) => {
      await settle();
      const deep = (node, selector, found = []) => {
        for (const child of node.querySelectorAll('*')) {
          if (child.matches(selector)) found.push(child);
          if (child.shadowRoot) deep(child.shadowRoot, selector, found);
        }
        return found;
      };
      const declaresEmptySlot = name =>
        !!el.shadowRoot?.querySelector(`slot[name="${name}"]`) && !el.querySelector(`:scope > [slot="${name}"]`);
      let host = el;
      if (declaresEmptySlot('backdrop')) {
        host = document.createElement(el.localName);
        const supply = (name, tag, text) => {
          if (!declaresEmptySlot(name)) return;
          const child = document.createElement(tag);
          child.setAttribute('slot', name);
          child.textContent = text;
          host.appendChild(child);
        };
        supply('backdrop', 'div', '');
        supply('invoker', 'button', 'open');
        supply('content', 'div', 'content');
        document.body.appendChild(host);
      }
      const nodes = () => [host, ...deep(host, '*'), ...(host.shadowRoot ? deep(host.shadowRoot, '*') : [])];
      const overlay = nodes().find(node => typeof node.opened === 'boolean' && typeof node.toggle === 'function');
      const settleHost = async () => {
        await host.updateComplete;
        if (overlay) await overlay.updateComplete;
        await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)));
      };
      await settleHost();
      expect(overlay !== undefined, 'an overlay is rendered').to.equal(true);
      const invoker = nodes().find(node => node.slot === 'invoker');
      expect(invoker !== undefined, 'the overlay has an invoker').to.equal(true);
      const backdrop = overlay._overlayCtrl?.config?.backdropNode;
      expect(
        backdrop instanceof HTMLElement,
        'a backdrop is passed to the overlay (config.backdropNode, or a child in its backdrop slot)',
      ).to.equal(true);
      const animatingIn = () => backdrop.classList.contains('overlays__backdrop--animation-in');
      expect(animatingIn(), 'the backdrop starts without the show animation').to.equal(false);

      // Local placement waits for popper before the overlay reports shown, so poll for the state, on a time budget:
      // twenty frames (the old poll) ran out on the first spec of a browser run, before popper had loaded, so the
      // first sample in a batch failed "the invoker opens the overlay" whatever it contained.
      const waitFor = async condition => {
        const deadline = Date.now() + 5000;
        while (!condition() && Date.now() < deadline) {
          await settleHost();
        }
      };
      invoker.click();
      await waitFor(() => overlay.opened && animatingIn());
      expect(overlay.opened, 'the invoker opens the overlay').to.equal(true);
      expect(animatingIn(), 'the passed backdrop is shown with the overlay').to.equal(true);

      invoker.click();
      await waitFor(() => !overlay.opened && !animatingIn());
      expect(overlay.opened, 'the invoker closes the overlay').to.equal(false);
      expect(animatingIn(), 'the passed backdrop is hidden with the overlay').to.equal(false);
      if (host !== el) host.remove();
    },
  },

  // docs: "## Local overlay with an arrow" (use-cases.md:515). ArrowMixin renders an arrow for a local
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
