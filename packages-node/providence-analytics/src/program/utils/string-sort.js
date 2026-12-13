/**
 * Sort `str1`, `str2` by ascending order [A to Z]
 * @example
 *   byStringAscendingSort('apple', 'banana') == -1
 *   byStringAscendingSort('banana', 'banana') == 0
 *   byStringAscendingSort('cucumber', 'banana') == 1
 * @param {string} str1 First string
 * @param {string} str2 Second string
 * @returns {number}
 */
export const byStringAscendingSort = (str1, str2) => str1.localeCompare(str2);
