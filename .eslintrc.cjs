const path = require('path');

module.exports = {
  extends: ['@open-wc/eslint-config', 'eslint-config-prettier'].map(require.resolve),
  overrides: [
    {
      files: ['**/*.js', '**/*.mjs'],
      rules: {
        'wc/guard-super-call': 'off', // types will prevent you from calling the super if it's not in the base class, making the guard unnecessary
        'no-await-in-loop': 'off',
        'import/no-unresolved': 'off', // eslint not smart enough atm to understand package exports maps
        camelcase: ['error', { properties: 'always' }],
      },
      parserOptions: {
        ecmaVersion: 'latest',
      },
    },
    {
      files: [
        '**/test-helpers/**/*.js',
        '**/test-suites/**/*.js',
        '**/test/**/*.{j,mj}s',
        '**/test-node/**/*.{j,mj}s',
        '**/demo/**/*.js',
        '**/docs/**/*.js',
        '**/*.config.js',
        'scripts/**/*.js',
        'packages-node/awesome-phonenumber/scripts/*.js',
      ],
      rules: {
        'lit/binding-positions': 'off',
        'lit/no-invalid-html': 'off',
        'lit/no-useless-template-literals': 'off',
        'no-console': 'off',
        'no-unused-expressions': 'off',
        'class-methods-use-this': 'off',
        'max-classes-per-file': 'off',
        'import/no-extraneous-dependencies': 'off', // we moved all devDependencies to root
      },
    },
    {
      files: ['demo/**/*.js'],
      rules: {
        'import/no-extraneous-dependencies': 'off',
      },
    },
    {
      // eslint-plugin-import@2.31.0's no-extraneous-dependencies rule has no support for
      // package.json "imports" subpaths: it strips the leading '#' and treats
      // '#awesome-phonenumber' as the external package 'awesome-phonenumber', which is never a
      // dependency (it is a local alias into ./generated/awesome-phonenumber, see
      // packages/ui/package.json's "imports" map). import/no-unresolved is already off repo-wide
      // for the same exports/imports-map gap; this is its no-extraneous-dependencies counterpart,
      // scoped to the one file importing the subpath.
      files: ['packages/ui/components/input-tel/src/PhoneUtilManager.js'],
      rules: {
        'import/no-extraneous-dependencies': 'off',
      },
    },
  ],
  settings: {
    'import/resolver': {
      [path.resolve('./scripts/eslint-resolver.cjs')]: {},
    },
  },
  env: {
    es2020: true,
  },
};
