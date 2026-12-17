// @ts-check
/*
 * Copyright 2026 Adobe. All rights reserved.
 *
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */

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
