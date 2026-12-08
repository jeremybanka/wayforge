# varmint

## 0.6.5

### Patch Changes

- 33fed78: Comline now supports ArkType 3 alongside ArkType 2. Flightdeck, Tempest, and Varmint now use ArkType 3 for runtime validation.
- Updated dependencies [33fed78]
  - comline@0.9.4

## 0.6.4

### Patch Changes

- Updated dependencies [4eed148]
  - comline@0.9.3

## 0.6.3

### Patch Changes

- Updated dependencies [90fab63]
  - comline@0.9.2

## 0.6.2

### Patch Changes

- 1de0695: Generate package READMEs from MDX with Galley 0.1.4 and Tonnage 0.4.0, using its Comment component for the generated-file notice, keeping bundle reports alongside the documentation and rendering import names as Markdown inline code.
- comline@0.9.1

## 0.6.1

### Patch Changes

- d82e6d9: Replay streamed fixtures without repeating records across file-read boundaries. Close recording files on completion, cancellation, and failure, including cancellation before the first record, and forward cancellation to the stream producer.

## 0.6.0

### Minor Changes

- f44fd6a: Native Nushell completion for `break-check`, `flightdeck`, `klaxon`, and `varmint` now requires Nushell 0.116.0 or newer, inheriting the updated Comline adapter's minimum version. The adapter uses named completion inputs, removes its positional-input deprecation warning, and preserves delegation to other completion providers.

  Upgrade Nushell before loading the updated native integration. For each CLI you use, rerun `<command> completion install nushell` (or regenerate its `.nu` file with `<command> completion nushell`) and open a new shell. Installed completion files are static copies and are not replaced by a package upgrade alone.

### Patch Changes

- Updated dependencies [f44fd6a]
  - comline@0.9.0

## 0.5.31

### Patch Changes

- Updated dependencies [4b479c6]
- Updated dependencies [4b479c6]
- Updated dependencies [4b479c6]
- Updated dependencies [4b479c6]
- Updated dependencies [4b479c6]
- Updated dependencies [4b479c6]
  - comline@0.8.1

## 0.5.30

### Patch Changes

- Updated dependencies [df27495]
  - comline@0.8.0

## 0.5.29

### Patch Changes

- Updated dependencies [a0a19eb]
  - comline@0.7.0

## 0.5.28

### Patch Changes

- 77719d3: Add shell completion and explicit completion installation for break-check, flightdeck, klaxon, and varmint, supporting Bash, Zsh, Fish, Nushell, and Carapace. Completion works without valid application configuration or running application commands. Suggest config files and directory options for break-check and flightdeck, CI as a suggested environment-variable name for varmint clean, and hide singleton options after they have been supplied.

  Accept kebab-case aliases for break-check, flightdeck, and klaxon options while preserving existing option names and configuration keys. Break-check also accepts --pattern as an alias for --testPattern.

  Display warnings on stderr for unknown options and options ignored on the selected command. FlightDeck keeps warnings separate from its JSON log output. Warnings remain advisory and do not change successful command exit codes.
- 4e8d5e9: Honor `--help` and `-h` on `track` and `clean` without starting tracking, preparing uploads, or cleaning fixture files.
- Updated dependencies [5cb9a6b]
  - comline@0.6.4

## 0.5.27

### Patch Changes

- Updated dependencies [77add5d]
- Updated dependencies [77add5d]
  - comline@0.6.3

## 0.5.26

### Patch Changes

- Updated dependencies [7ece520]
  - comline@0.6.2

## 0.5.25

### Patch Changes

- Updated dependencies [fcf1e8d]
- Updated dependencies [7b68b5a]
  - comline@0.6.1

## 0.5.24

### Patch Changes

- Updated dependencies [8918771]
  - comline@0.6.0

## 0.5.23

### Patch Changes

- 413ab8f: Configure platform-specific Tonnage measurements, move the existing bundle-size reports to the end of each package README, and enforce report freshness in CI.
- comline@0.5.4

## 0.5.22

### Patch Changes

- 5c9016d: Replace Bundlephobia badges with exact Tonnage bundle-size reports.
- comline@0.5.3

## 0.5.21

### Patch Changes

- 7b66e63: License all first-party code and assets under the Mozilla Public License 2.0 and include the license notice in published packages.
- Updated dependencies [7b66e63]
  - comline@0.5.2
  - safedeposit@0.1.3

## 0.5.20

### Patch Changes

- f0bdc18: Preserve every touched fixture case when flushing a collection.
- f0bdc18: Expand the agent guide with safe recording and fixture-lifecycle practices.

## 0.5.19

### Patch Changes

- 97fc3dd: Ship an AGENTS.md guide with the package.

## 0.5.18

### Patch Changes

- Updated dependencies [b4c93d6]
  - comline@0.5.1

## 0.5.17

### Patch Changes

- Updated dependencies [06c0f4a]
- Updated dependencies [06c0f4a]
  - comline@0.5.0

## 0.5.16

### Patch Changes

- Updated dependencies [523a6bd]
  - comline@0.4.8

## 0.5.15

### Patch Changes

- comline@0.4.7

## 0.5.14

### Patch Changes

- 7a2d506: Use Node's built-in `styleText` for terminal colors instead of depending on `picocolors`.
- Updated dependencies [7a2d506]
  - comline@0.4.6

## 0.5.13

### Patch Changes

- comline@0.4.5

## 0.5.12

### Patch Changes

- comline@0.4.4

## 0.5.11

### Patch Changes

- Updated dependencies [93fd532]
  - comline@0.4.3

## 0.5.10

### Patch Changes

- Updated dependencies [c9803fd]
  - comline@0.4.2

## 0.5.9

### Patch Changes

- Updated dependencies [442b401]
  - comline@0.4.1

## 0.5.8

### Patch Changes

- Updated dependencies [9aa40f0]
- Updated dependencies [9aa40f0]
- Updated dependencies [9aa40f0]
  - comline@0.4.0

## 0.5.7

### Patch Changes

- Updated dependencies [3893540]
  - comline@0.3.3

## 0.5.6

### Patch Changes

- f903d0e: ✨ Go-to-definition should now route to source files via source maps now shipped for type declarations.
- Updated dependencies [f903d0e]
  - safedeposit@0.1.2
  - comline@0.3.2

## 0.5.5

### Patch Changes

- comline@0.3.1

## 0.5.4

### Patch Changes

- 3559c8a: ✨ Squirrel adds special-case support for functions that return `Promise<Error>`. Previously, only JSON values could be safely cached by Squirrel.

## 0.5.3

### Patch Changes

- 301af4f: ✨ Greatly improved the error logged when a cache miss occurs in read mode.

## 0.5.2

### Patch Changes

- d47eeed: 🐛 Fix issue where, for long cache keys, an invalid filename containing a forward slash could be produced.

## 0.5.1

### Patch Changes

- cb2596b: ⬆️ Use `zod/v4` (included in `zod@^3.25.0`).
- Updated dependencies [cb2596b]
  - comline@0.3.0

## 0.5.0

### Minor Changes

- f523299: 💥 BREAKING CHANGE: Varmint cache filenames now include a much shorter hash in base64 format. `/` is replaced with `_` and the hash is truncated to 8 characters. When a cache key is too long, now the beginning of the key as well as the end of the key are trimmed to fit within the max length.

## 0.4.10

### Patch Changes

- 29c48a5: ♻️ Changed build vendor from `tsup` to `tsdown`.
- Updated dependencies [29c48a5]
  - safedeposit@0.1.1
  - comline@0.2.5

## 0.4.9

### Patch Changes

- Updated dependencies [c8927e5]
  - comline@0.2.4

## 0.4.8

### Patch Changes

- Updated dependencies [c5c9ae1]
  - comline@0.2.3

## 0.4.7

### Patch Changes

- comline@0.2.2

## 0.4.6

### Patch Changes

- comline@0.2.1

## 0.4.5

### Patch Changes

- Updated dependencies [9e9afe4]
- Updated dependencies [9e9afe4]
  - comline@0.2.0

## 0.4.4

### Patch Changes

- 93e1af1: 📝 Update README.md.
  - comline@0.1.10

## 0.4.3

### Patch Changes

- 24e579c: 🐛 Fix bug where in cases of super long inputs, varmint would fail to shorten them into something reasonable for the file system.

## 0.4.2

### Patch Changes

- 2743527: ✨ Add a `--help` page to the CLI.
- Updated dependencies [2743527]
- Updated dependencies [2743527]
- Updated dependencies [2743527]
  - comline@0.1.9

## 0.4.1

### Patch Changes

- Updated dependencies [6771243]
  - comline@0.1.8

## 0.4.0

### Minor Changes

- d925c91: 💥 BREAKING CHANGE: cli goes from `varmint-track` to `varmint -- track` and from `varmint-clean` to `varmint -- clean`.

### Patch Changes

- d925c91: ✨ Allow passing a `--ci-flag` option to `varmint -- clean`. If passed, this will place all unmatched files in `/tmp/varmint-uploads` for use github actions artifacts.

## 0.3.13

### Patch Changes

- 71a1247: 🐛 Don't bundle dependencies.

## 0.3.12

### Patch Changes

- 324da01: ✨ Add a method to prepare upload artifacts with complete unmatched inputs to `varmintWorkspaceManager`.

## 0.3.11

### Patch Changes

- dcf4214: 🐛 Fix issue where certain filenames would always be purged if they contained the sequence "\_\_".

## 0.3.10

### Patch Changes

- 80c6b5c: 🐛 Fix issue with `varmintWorkspaceManager`, where, on cleanup, the `.ferret` folder, if initialized in the default location (nested under `.varmint`) would be deleted.
- 80c6b5c: ✨ Ship the `bin` files, `varmint-track` and `varmint-clean`. A nice way to use the varmint workspace manager from the command line.
- 80c6b5c: 🐛 Fix issue with `varmintWorkspaceManager`, where, on initialization of tracking, the existing cache would not be properly cleared.
- 80c6b5c: 🐛 Fix issue with `varmintWorkspaceManager`, where, on cleanup, all `.stream.txt` files would always be deleted.
- 80c6b5c: 🔊 Improve logging in `varmintWorkspaceManager`.

## 0.3.9

### Patch Changes

- 3057cd5: ✨ Add `varmintWorkspaceManager` tool. This allows for the global tracking of all resources accessed from `process.cwd()` using varmint.
- Updated dependencies [3057cd5]
- Updated dependencies [3057cd5]
- Updated dependencies [3057cd5]
  - safedeposit@0.1.0

## 0.3.8

### Patch Changes

- 635ef98: 🔧 Add repository declaration to manifest.

## 0.3.7

### Patch Changes

- 944e1f9: 🔊 Improved error message from v0.3.6, to now indicate the name of the file that wasn't found, along with its content.

## 0.3.6

### Patch Changes

- 6e768e9: 🔊 Add detail error logs for when a cache miss occurs when squirrel or ferret are in read mode. Now, when a read fails, you can compare `YOUR INPUT DATA` against all `CACHED INPUT FILES` in the same folder.

## 0.3.5

### Patch Changes

- 3ec2c4b: 🔊 Improve error logs when an input file is determined to be missing.

## 0.3.4

### Patch Changes

- 36c47ba: 🐛 Fix issue where the base directory for storing varmint's cached files wouldn't be created if it was nested inside an already non-existing directory.

## 0.3.3

### Patch Changes

- ddab8c7: 🐛 Fix bug where the `Ferret` class wasn't properly exported and neither was `CacheMode` (previously `SquirrelMode`).

## 0.3.2

### Patch Changes

- e4d940b: ✨ New class, Ferret, provides a way to record and automatically play back streams.

## 0.3.1

### Patch Changes

- 460ada1: 🏷️ Squirreled type represents the interface to a function that is being cached via Squirrel.

## 0.3.0

### Minor Changes

- 1883903: 💥 BREAKING CHANGE: cache files created by varmint will now only contain characters matching "a-z", "A-Z", "0-9", "-", "+", and "\_". All characters aside from this will be replaced with "\_".

### Patch Changes

- 1883903: ✨ Excessively long cache file names will be truncated, prioritizing the end of the string, and suffixed with a hash of the full string in the form `<...truncated>+<hash>.json`.

## 0.2.0

### Minor Changes

- 8a4e38e: 💥 BREAKING CHANGE: Squirrel uses subfolders instead of segments in the filepath.

### Patch Changes

- 8a4e38e: ✨ Squirrel adds the `flush()` method, allowing for the cleanup of derelict mocks."

## 0.1.1

### Patch Changes

- c9993a6: 🐛 Fix issue where sometimes, if a test timed out during a recording, the old output would remain present for a new input. Fixed this by removing old outputs when new inputs are written.

## 0.1.0

### Minor Changes

- da8f2fd: 🏷️ Squirrel, instead of the completions object having a `get` method, it now has a `for` method that take the key and returns an object with a `get` method. This method matches the original function signature.
