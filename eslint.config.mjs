// @ts-check

import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig({
  files: [tseslint.globs.tsDeclaration],
  extends: [
    js.configs.recommended,
    tseslint.configs.recommended,
  ],
  rules: {
    // Allow for empty objects used to help act as "placeholders" for static or
    // instance types representations.
    "@typescript-eslint/no-empty-object-type": "off",
  }
});
