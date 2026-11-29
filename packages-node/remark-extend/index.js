const { remarkExtend } = require('./src/remarkExtend.js');
const { remarkDedupePageImports } = require('./src/dedupePageImports.js');
const { IMPORTED_FROM, PAGE_ORIGIN } = require('./src/importOrigin.js');

module.exports = {
  remarkExtend,
  remarkDedupePageImports,
  IMPORTED_FROM,
  PAGE_ORIGIN,
};
