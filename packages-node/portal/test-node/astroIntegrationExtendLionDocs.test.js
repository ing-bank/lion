import { expect } from 'chai';
import path from 'path';
import { fileURLToPath } from 'url';
import { extendLionDocs } from '../src/astroIntegrationExtendLionDocs.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

describe('extendLionDocs (astro integration)', () => {
  it('returns a named AstroIntegration with an astro:config:setup hook', async () => {
    const integration = await extendLionDocs({
      nodeModulesDir: path.join(__dirname, 'fixtures/node_modules'),
      npmScope: '@acme',
      classPrefix: 'Wolf',
      classBareImport: 'wolf-web/',
      tagPrefix: 'wolf-',
      tagBareImport: '#',
    });

    expect(integration.name).to.equal('@lion/portal');
    expect(integration.hooks['astro:config:setup']).to.be.a('function');
  });

  it('registers the 3 remark plugins on the markdown config via updateConfig', async () => {
    const integration = await extendLionDocs({
      nodeModulesDir: path.join(__dirname, 'fixtures/node_modules'),
      npmScope: '@acme',
      classPrefix: 'Wolf',
      classBareImport: 'wolf-web/',
      tagPrefix: 'wolf-',
      tagBareImport: '#',
    });

    /** @type {unknown} */
    let receivedConfig;
    integration.hooks['astro:config:setup']({
      updateConfig: config => {
        receivedConfig = config;
        return config;
      },
    });

    const { markdown } = /** @type {{ markdown: { remarkPlugins: unknown[] } }} */ (receivedConfig);
    expect(markdown.remarkPlugins).to.have.lengthOf(3);
  });
});
