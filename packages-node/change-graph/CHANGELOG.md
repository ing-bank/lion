# change-graph

## 0.1.1

### Patch Changes

- 225c665: Read changed file names from git with `-z`, so a file with a non-ASCII letter (`café.js`) in its name is no longer reported as not in the graph and its tests are selected.

## 0.1.0

### Minor Changes

- 52b38f3: Add `change-graph`: a codebase-agnostic engine for change-impact analysis (import graph via oxc, reference tree, content hashing and verification state).
