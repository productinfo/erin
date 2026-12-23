import { configs, plugins } from 'eslint-config-airbnb-extended';
import jest from 'eslint-plugin-jest';
import prettier from 'eslint-plugin-prettier/recommended';

export default [
  {
    ignores: [
      'build/**',
      'react-build/**',
      'ts-temp/**',
      'dist/**',
      'node_modules/**',
    ],
  },
  plugins.stylistic,
  plugins.importX,
  plugins.node,
  plugins.react,
  plugins.reactA11y,
  plugins.reactHooks,
  plugins.typescriptEslint,
  ...configs.base.recommended,
  ...configs.base.typescript,
  ...configs.react.recommended,
  ...configs.react.typescript,
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      globals: {
        React: true,
        JSX: true,
        NodeJS: true,
        Electron: true,
        HeadersInit: true,
      },
    },
    rules: {
      'no-shadow': 'off',
      '@typescript-eslint/no-shadow': 'error',
      'no-use-before-define': 'off',
      '@typescript-eslint/no-use-before-define': 'error',
      'no-unused-vars': 'off',
      'import-x/no-unresolved': 'off',
      'import-x/no-extraneous-dependencies': 'off',
      'import-x/extensions': 'off',
      'react/jsx-filename-extension': [2, {
        extensions: ['.js', '.jsx', '.ts', '.tsx', 'scss', '.test.ts'],
      }],
      'linebreak-style': 'off',
      'no-param-reassign': 'off',
    },
  },
  {
    files: ['**/*.test.{ts,tsx,js}', '**/__tests__/**/*.{ts,tsx,js}'],
    ...jest.configs['flat/recommended'],
  },
  prettier,
];
