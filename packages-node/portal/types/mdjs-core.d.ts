// @mdjs/core ships no type declarations; this package re-exports it (src/mdjs.mjs) and uses its
// remark plugins directly (src/remark.mjs), so a loose ambient module keeps both untyped instead
// of erroring on every import.
declare module '@mdjs/core';
