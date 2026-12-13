import { expect } from 'chai';
import unifiedPkg from 'unified';
import remarkParse from 'remark-parse';
import remarkStringify from 'remark-stringify';
import { remarkExtendLionDocsTransformJs } from '../src/remarkExtendLionDocsTransformJs.js';

const unified = /** @type {any} */ (unifiedPkg);

/**
 * @param {string} markdown
 * @param {object} extendDocsConfig
 */
async function process(markdown, extendDocsConfig) {
  const file = await unified()
    .use(remarkParse)
    .use(remarkExtendLionDocsTransformJs, { extendDocsConfig })
    .use(remarkStringify)
    .process(markdown);
  return String(file);
}

const extendDocsConfig = {
  changes: [
    {
      name: '@lion/accordion - LionAccordion',
      variable: {
        from: 'LionAccordion',
        to: 'IngAccordion',
        paths: [{ from: '@lion/accordion', to: 'ing-web/accordion' }],
      },
    },
    {
      name: '@lion/accordion/define',
      tag: {
        from: 'lion-accordion',
        to: 'ing-accordion',
        paths: [{ from: '@lion/accordion/define', to: '#accordion/define' }],
      },
    },
  ],
};

describe('remarkExtendLionDocsTransformJs', () => {
  it('rewrites imports/classes in js script and story code blocks', async () => {
    const result = await process(
      [
        '',
        '```js script',
        "import { LionAccordion } from '@lion/accordion';",
        "import '@lion/accordion/define';",
        '```',
        '',
        '```js preview-story',
        'export const main = () => html`',
        '  <lion-accordion></lion-accordion>',
        '`;',
        '```',
      ].join('\n'),
      extendDocsConfig,
    );

    expect(result).to.include(
      ['```js script', "import { IngAccordion } from 'ing-web/accordion';", "import '#accordion/define';", '```'].join(
        '\n',
      ),
    );
    expect(result).to.include('<ing-accordion></ing-accordion>');
  });

  it('rewrites tags in html story code blocks', async () => {
    const result = await process(
      ['', '```html preview-story', '<lion-accordion></lion-accordion>', '```'].join('\n'),
      extendDocsConfig,
    );

    expect(result).to.include('<ing-accordion></ing-accordion>');
  });

  it('keeps import assertions intact', async () => {
    const result = await process(
      [
        '',
        '```js script',
        "import style from '@lion/accordion/style' assert { type: 'css' };",
        '```',
      ].join('\n'),
      extendDocsConfig,
    );

    expect(result).to.include("import style from '@lion/accordion/style' assert { type: 'css' };");
  });
});
