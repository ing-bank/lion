// @ts-ignore
import { mkdir } from 'fs/promises';

/**
 * Makes a directory recursively & asynchronously
 * @param {string} dirPath
 */
export const makeDir = async dirPath => mkdir(dirPath, { recursive: true });
