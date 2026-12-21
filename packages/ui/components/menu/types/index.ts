import { LionMenu } from '../src/LionMenu.js';
import { LionItem, LionMenuitem } from '../src/InteractiveListMixin.js';

declare global {
  interface HTMLElementTagNameMap {
    'lion-menu': LionMenu;
    'lion-item': LionItem;
    'lion-menuitem': LionMenuitem;
  }
}

export * from './InteractiveListMixinTypes.js';
export * from './MoreButtonMenuMixinTypes.js';
export * from './MultiLevelListMixinTypes.js';
export * from './OverlayWithListInvokerMixinTypes.js';
export { LionMenu, LionItem, LionMenuitem };
