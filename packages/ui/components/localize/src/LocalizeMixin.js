import { dedupeMixin } from '@open-wc/dedupe-mixin';
import { nothing } from 'lit';
import { until } from 'lit/directives/until.js';
import { getLocalizeManager } from './getLocalizeManager.js';

/**
 * @typedef {import('lit/directive.js').DirectiveResult} DirectiveResult
 * @typedef {import('../types/LocalizeMixinTypes.js').LocalizeMixin} LocalizeMixin
 * @typedef {import('../types/LocalizeMixinTypes.js').NamespaceObject} NamespaceObject
 */

/**
 * # LocalizeMixin - for self managed templates
 * @type {LocalizeMixin}
 * @param {import('@open-wc/dedupe-mixin').Constructor<import('lit').LitElement>} superclass
 */
// prettier-ignore
const LocalizeMixinImplementation = /** @type {LocalizeMixin} */ (superclass =>
  class LocalizeMixin extends superclass {
    /**
     * @returns {NamespaceObject[]}
     */
    static get localizeNamespaces() {
      return [];
    }

    /**
     * @returns {boolean}
     */
    static get waitForLocalizeNamespaces() {
      return true;
    }

    /** @param {...any} restArgs */
    constructor(...restArgs) {
      super(...restArgs);

      this._localizeManager = getLocalizeManager();
       /** @private */
      this.__localeUpdatedRan = false;

      /** @private */
      this.__boundLocalizeOnLocaleChanged =
        /** @param {...Object} args */
        (...args) => {
          const event = /** @type {CustomEvent} */ (Array.from(args)[0]);
          this.__localizeOnLocaleChanged(event);
        };

      this.__boundLocalizeOnLocaleChanging = () => {
        this.__localizeOnLocaleChanging();
      };

      // should be loaded in advance
      /** @private */
      this.__localizeStartLoadingNamespaces();

      if (this.localizeNamespacesLoaded) {
        this.localizeNamespacesLoaded.then(() => {
          /** @private */
          this.__localizeMessageSync = true;
        });
      }
    }

    /**
     * hook into LitElement to only render once all translations are loaded
     * @returns {Promise.<void>}
     */
    async scheduleUpdate() {
      // An older singleton LocalizeManager may not have the cache check yet.
      // @ts-expect-error we allow calling protected members from siblings within the same system
      const areLocalizeNamespacesLoaded = this._localizeManager._areNamespacesInCache?.(
        this.__getUniqueNamespaces(),
      ) || false;

      if (areLocalizeNamespacesLoaded) {
        // `onLocaleReady()` will only actually run, if `localeUpdated` wasn't emitted yet
        // (ie. `__localeUpdatedRan` is false).
        this.onLocaleReady();
      }

      if (
        !areLocalizeNamespacesLoaded &&
        Object.getPrototypeOf(this).constructor.waitForLocalizeNamespaces
      ) {
        await this.localizeNamespacesLoaded;
      }
      super.scheduleUpdate();
    }

    connectedCallback() {
      super.connectedCallback();
      // An older singleton LocalizeManager may not have the cache check yet.
      // @ts-expect-error we allow calling protected members from siblings within the same system
      const areLocalizeNamespacesLoaded = this._localizeManager._areNamespacesInCache?.(
        this.__getUniqueNamespaces(),
      ) || false;
      // If namespaces are already loaded, make localize run synchronously.
      // `this.onLocaleReady()` should still be run however: it will run during `scheduleUpdate()` synchronously
      // to make sure it is run at the expected time. ie after `connectedCallback()`, but before `update()`
      if (areLocalizeNamespacesLoaded) {
        this.__localizeMessageSync = true;
      } else if (this.localizeNamespacesLoaded) {
        this.localizeNamespacesLoaded.then(() => this.onLocaleReady());
      }
      this._localizeManager.addEventListener(
        '__localeChanging',
        this.__boundLocalizeOnLocaleChanging,
      );
      this._localizeManager.addEventListener('localeChanged', this.__boundLocalizeOnLocaleChanged);
    }

    disconnectedCallback() {
      super.disconnectedCallback();
      this._localizeManager.removeEventListener(
        '__localeChanging',
        this.__boundLocalizeOnLocaleChanging,
      );
      this._localizeManager.removeEventListener(
        'localeChanged',
        this.__boundLocalizeOnLocaleChanged,
      );
    }

    /**
     * @param {string | string[]} keys
     * @param {Object.<string,any>} [variables]
     * @param {Object} [options]
     * @param {string} [options.locale]
     * @returns {string | DirectiveResult}
     */
    msgLit(keys, variables, options) {
      if (this.__localizeMessageSync) {
        return this._localizeManager.msg(keys, variables, options);
      }

      if (!this.localizeNamespacesLoaded) {
        return '';
      }

      return until(
        this.localizeNamespacesLoaded.then(() =>
          this._localizeManager.msg(keys, variables, options),
        ),
        nothing,
      );
    }

    /**
     * @returns {NamespaceObject[]}
     * @private
     */
    __getUniqueNamespaces() {
      /** @type {NamespaceObject[]} */
      const uniqueNamespaces = [];

      // IE11 does not support iterable in the constructor
      const s = new Set();
      Object.getPrototypeOf(this).constructor.localizeNamespaces.forEach(s.add.bind(s));
      s.forEach(uniqueNamespace => {
        uniqueNamespaces.push(uniqueNamespace);
      });
      return uniqueNamespaces;
    }

    /** @private */
    __localizeStartLoadingNamespaces() {
      this.localizeNamespacesLoaded = this._localizeManager.loadNamespaces(
        this.__getUniqueNamespaces(),
      );
    }

    /**
     * Start loading namespaces on the event that is sent immediately
     * when this._localizeManager.locale changes --> 'localeChanging'
     * @private
     */
    __localizeOnLocaleChanging() {
      this.__localizeStartLoadingNamespaces();
      this.__localeUpdatedRan = false;
    }

    /**
     * @param {CustomEvent} event
     * @private
     */
    __localizeOnLocaleChanged(event) {
      this.onLocaleChanged(event.detail.newLocale, event.detail.oldLocale);
    }

    onLocaleReady() {
      if (!this.__localeUpdatedRan) {
        this.onLocaleUpdated();
        this.__localeUpdatedRan = true;
      }
    }

    /**
     * @param {string} newLocale
     * @param {string} oldLocale
     */
    // eslint-disable-next-line no-unused-vars
    onLocaleChanged(newLocale, oldLocale) {
      if (!this.__localeUpdatedRan) {
        this.onLocaleUpdated();
        this.__localeUpdatedRan = true;
        this.requestUpdate();
      }
    }

    // eslint-disable-next-line class-methods-use-this
    onLocaleUpdated() {}
  });

export const LocalizeMixin = dedupeMixin(LocalizeMixinImplementation);
