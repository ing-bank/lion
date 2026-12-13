/**
 * The dedupe/rename pass for a page's module code. A page built from several sections of the same
 * file (or from blocks that declare the same import) is one module in mdjs, and a binding declared
 * twice there is a SyntaxError for the whole page. This pass drops exact duplicate imports and
 * renames the colliding binding on the declaration that yields.
 *
 * The implementation lives next to remark-extend's own copy in this package
 * (`../remark-extend/dedupePageImports.cjs`), next to the marking the extend pass leaves on copied
 * blocks (`IMPORTED_FROM`, `PAGE_ORIGIN`) that this pass reads. It has to run after the extend pass
 * and before the mdjs steps that collect the page's code (see ../remark.mjs). Keeping the two
 * together means the marking and its reader can never drift apart.
 */
export { remarkDedupePageImports } from '../remark-extend/dedupePageImports.cjs';
