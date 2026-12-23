import { Constructor } from '@open-wc/dedupe-mixin';
import { LitElement } from 'lit';
import { InteractiveListHost } from './InteractiveListMixinTypes.js';

/**
 * The 'more' button pattern: items that do not fit are moved into a sub menu behind a more
 * button. See `OverflowListMixin`.
 */
export declare class OverflowListHost extends InteractiveListHost {
  public overflowStrategy: 'more-menu'|'scroll-buttons'|'scroll-bar'|'none';

  protected _initOverflowList(): void;

  protected _getDeepActiveElement(): Element | null;

  protected _createMoreButtonWrapper(): void;

  getMoreButtonSlotProjection(): Element | null;

  getMoreButtonMenu(): Element | null;

  getMoreButtonMenuWrapper(): Element | null;

  displayMoreButton(): void;

  hideMoreButton(): void;

  doItemsFit(): boolean;

  getListItems(): Element[];

  moveItemToMoreButtonMenuFromMainMenu(params: {
    moreButtonMenuElement: HTMLElement;
    listItem: HTMLElement;
  }): void;

  moveAllItemsToMainMenuFromMoreButtonMenu(): void;

  renderAllItemsInMainMenu(): void;

  hideItemsOneByOneInMainMenuUntilTheyFit(): void;

  moveHiddenItemsFromMainMenuToMoreButtonMenu(hiddenItemsCount: number): void;

  protected _resizeInit(): void;

  protected _resizeBefore(): void;

  protected _resizeAfterFit(): void;

  protected _resizeAfterOverflow(): void;
}

export declare function OverflowListImplementation<T extends Constructor<LitElement>>(
  superclass: T,
): T &
  Constructor<OverflowListHost> &
  Pick<typeof OverflowListHost, keyof typeof OverflowListHost> &
  Pick<typeof LitElement, keyof typeof LitElement>;

export type OverflowListMixin = typeof OverflowListImplementation;