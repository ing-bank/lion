/**
 * The marking the extend pass leaves on the blocks it copies out of another file, and the origin
 * a page's own blocks have. remarkExtend sets the marking; the dedupe pass reads it.
 */
const IMPORTED_FROM = '__remarkExtendImportedFrom';
/** Origin of a block the page declares itself, as opposed to one copied out of a file. */
const PAGE_ORIGIN = '<page>';

module.exports = {
  IMPORTED_FROM,
  PAGE_ORIGIN,
};
