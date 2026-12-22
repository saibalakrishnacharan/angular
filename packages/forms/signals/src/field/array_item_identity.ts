/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */

/**
 * When `valueForWrite` spreads a non-extensible row, the replacement stores the previous row here
 * so array field identity can move to the editable copy without treating `value.set` as an edit.
 */
export const ARRAY_ITEM_IDENTITY_SOURCE: unique symbol = Symbol(
  typeof ngDevMode !== 'undefined' && ngDevMode ? 'ARRAY_ITEM_IDENTITY_SOURCE' : '',
);