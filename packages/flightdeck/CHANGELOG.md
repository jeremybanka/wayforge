# flightdeck

## 0.5.5

### Patch Changes

- 33fed78: Comline now supports ArkType 3 alongside ArkType 2. Flightdeck, Tempest, and Varmint now use ArkType 3 for runtime validation.
- Updated dependencies [33fed78]
  - comline@0.9.4

## 0.5.4

### Patch Changes

- Updated dependencies [4eed148]
  - comline@0.9.3

## 0.5.3

### Patch Changes

- Updated dependencies [90fab63]
  - comline@0.9.2

## 0.5.2

### Patch Changes

- 8f319df: Upgrade to atom.io 0.54.0. Use the standalone realtime package for Flightdeck process messaging and Tempest multiplayer, and the standalone React bindings and devtools in Tempest.

## 0.5.1

### Patch Changes

- comline@0.9.1

## 0.5.0

### Minor Changes

- f44fd6a: Native Nushell completion for `break-check`, `flightdeck`, `klaxon`, and `varmint` now requires Nushell 0.116.0 or newer, inheriting the updated Comline adapter's minimum version. The adapter uses named completion inputs, removes its positional-input deprecation warning, and preserves delegation to other completion providers.

  Upgrade Nushell before loading the updated native integration. For each CLI you use, rerun `<command> completion install nushell` (or regenerate its `.nu` file with `<command> completion nushell`) and open a new shell. Installed completion files are static copies and are not replaced by a package upgrade alone.

### Patch Changes

- Updated dependencies [f44fd6a]
  - comline@0.9.0

## 0.4.26

### Patch Changes

- Updated dependencies [4b479c6]
- Updated dependencies [4b479c6]
- Updated dependencies [4b479c6]
- Updated dependencies [4b479c6]
- Updated dependencies [4b479c6]
- Updated dependencies [4b479c6]
  - comline@0.8.1

## 0.4.25

### Patch Changes

- Updated dependencies [df27495]
  - comline@0.8.0

## 0.4.24

### Patch Changes

- Updated dependencies [a0a19eb]
  - comline@0.7.0

## 0.4.23

### Patch Changes

- 77719d3: Add shell completion and explicit completion installation for break-check, flightdeck, klaxon, and varmint, supporting Bash, Zsh, Fish, Nushell, and Carapace. Completion works without valid application configuration or running application commands. Suggest config files and directory options for break-check and flightdeck, CI as a suggested environment-variable name for varmint clean, and hide singleton options after they have been supplied.

  Accept kebab-case aliases for break-check, flightdeck, and klaxon options while preserving existing option names and configuration keys. Break-check also accepts --pattern as an alias for --testPattern.

  Display warnings on stderr for unknown options and options ignored on the selected command. FlightDeck keeps warnings separate from its JSON log output. Warnings remain advisory and do not change successful command exit codes.
- Updated dependencies [5cb9a6b]
  - comline@0.6.4

## 0.4.22

### Patch Changes

- Updated dependencies [77add5d]
- Updated dependencies [77add5d]
  - comline@0.6.3

## 0.4.21

### Patch Changes

- Updated dependencies [7ece520]
  - comline@0.6.2

## 0.4.20

### Patch Changes

- Updated dependencies [fcf1e8d]
- Updated dependencies [7b68b5a]
  - comline@0.6.1

## 0.4.19

### Patch Changes

- Updated dependencies [8918771]
  - comline@0.6.0

## 0.4.18

### Patch Changes

- comline@0.5.4

## 0.4.17

### Patch Changes

- comline@0.5.3

## 0.4.16

### Patch Changes

- 7b66e63: License all first-party code and assets under the Mozilla Public License 2.0 and include the license notice in published packages.
- Updated dependencies [7b66e63]
  - comline@0.5.2
  - safedeposit@0.1.3

## 0.4.15

### Patch Changes

- Updated dependencies [b4c93d6]
  - comline@0.5.1

## 0.4.14

### Patch Changes

- Updated dependencies [06c0f4a]
- Updated dependencies [06c0f4a]
  - comline@0.5.0

## 0.4.13

### Patch Changes

- Updated dependencies [523a6bd]
  - comline@0.4.8

## 0.4.12

### Patch Changes

- comline@0.4.7

## 0.4.11

### Patch Changes

- Updated dependencies [c292fcc]
  - atom.io@0.47.2

## 0.4.10

### Patch Changes

- Updated dependencies [d7f959a]
  - atom.io@0.47.1

## 0.4.9

### Patch Changes

- Updated dependencies [0d983bd]
- Updated dependencies [228d4bf]
  - atom.io@0.47.0

## 0.4.8

### Patch Changes

- Updated dependencies [7a2d506]
  - comline@0.4.6
  - atom.io@0.46.34

## 0.4.7

### Patch Changes

- Updated dependencies [32c0c0c]
  - atom.io@0.46.34

## 0.4.6

### Patch Changes

- comline@0.4.5
- atom.io@0.46.33

## 0.4.5

### Patch Changes

- Updated dependencies [3ae1221]
  - atom.io@0.46.33

## 0.4.4

### Patch Changes

- Updated dependencies [60c8ad1]
  - atom.io@0.46.32

## 0.4.3

### Patch Changes

- Updated dependencies [579b866]
  - atom.io@0.46.31

## 0.4.2

### Patch Changes

- Updated dependencies [67d68ff]
  - atom.io@0.46.30

## 0.4.1

### Patch Changes

- Updated dependencies [40c001b]
- Updated dependencies [40c001b]
  - atom.io@0.46.29

## 0.4.0

### Minor Changes

- f61612e: 💥 Upgraded the schema for lnav format to zod 4.

## 0.3.50

### Patch Changes

- Updated dependencies [fbde1a3]
  - atom.io@0.46.28

## 0.3.49

### Patch Changes

- Updated dependencies [cfa5d27]
  - atom.io@0.46.27

## 0.3.48

### Patch Changes

- Updated dependencies [7706a15]
  - atom.io@0.46.26

## 0.3.47

### Patch Changes

- Updated dependencies [7bc5a4c]
  - atom.io@0.46.25

## 0.3.46

### Patch Changes

- comline@0.4.4
- atom.io@0.46.24

## 0.3.45

### Patch Changes

- Updated dependencies [db9547a]
  - atom.io@0.46.24

## 0.3.44

### Patch Changes

- Updated dependencies [7b7227e]
  - atom.io@0.46.23

## 0.3.43

### Patch Changes

- Updated dependencies [3bf1ad0]
  - atom.io@0.46.22

## 0.3.42

### Patch Changes

- Updated dependencies [585391e]
  - atom.io@0.46.21

## 0.3.41

### Patch Changes

- Updated dependencies [b925598]
- Updated dependencies [b925598]
  - atom.io@0.46.20

## 0.3.40

### Patch Changes

- d693474: 🐛 Removed zod from bundled type declaration; added zod 4 as peer dependency.

## 0.3.39

### Patch Changes

- Updated dependencies [a47c12a]
  - atom.io@0.46.19

## 0.3.38

### Patch Changes

- Updated dependencies [89fa483]
  - atom.io@0.46.18

## 0.3.37

### Patch Changes

- Updated dependencies [b211c6c]
- Updated dependencies [b211c6c]
  - atom.io@0.46.17

## 0.3.36

### Patch Changes

- Updated dependencies [0c6ef46]
  - atom.io@0.46.16

## 0.3.35

### Patch Changes

- Updated dependencies [c38ed7f]
  - atom.io@0.46.15

## 0.3.34

### Patch Changes

- Updated dependencies [a061ed7]
  - atom.io@0.46.14

## 0.3.33

### Patch Changes

- Updated dependencies [a0f4ee4]
- Updated dependencies [a0f4ee4]
  - atom.io@0.46.13

## 0.3.32

### Patch Changes

- Updated dependencies [70646ec]
  - atom.io@0.46.12

## 0.3.31

### Patch Changes

- Updated dependencies [efcba16]
- Updated dependencies [efcba16]
- Updated dependencies [efcba16]
  - atom.io@0.46.11

## 0.3.30

### Patch Changes

- Updated dependencies [7aa3138]
  - atom.io@0.46.10

## 0.3.29

### Patch Changes

- Updated dependencies [0cf0dd4]
- Updated dependencies [1c9ed67]
- Updated dependencies [9e17723]
- Updated dependencies [c5c9562]
- Updated dependencies [79d2a6d]
  - atom.io@0.46.9

## 0.3.28

### Patch Changes

- Updated dependencies [518d1c1]
- Updated dependencies [518d1c1]
  - atom.io@0.46.8

## 0.3.27

### Patch Changes

- Updated dependencies [3e53dd1]
  - atom.io@0.46.7

## 0.3.26

### Patch Changes

- Updated dependencies [8742047]
- Updated dependencies [8742047]
- Updated dependencies [8742047]
  - atom.io@0.46.6

## 0.3.25

### Patch Changes

- Updated dependencies [9414e56]
  - atom.io@0.46.5

## 0.3.24

### Patch Changes

- Updated dependencies [85844b8]
- Updated dependencies [85844b8]
- Updated dependencies [85844b8]
  - atom.io@0.46.4

## 0.3.23

### Patch Changes

- Updated dependencies [fa186d1]
  - atom.io@0.46.3

## 0.3.22

### Patch Changes

- Updated dependencies [63ed158]
  - atom.io@0.46.2

## 0.3.21

### Patch Changes

- Updated dependencies [773f333]
- Updated dependencies [773f333]
- Updated dependencies [773f333]
- Updated dependencies [773f333]
- Updated dependencies [773f333]
  - atom.io@0.46.1

## 0.3.20

### Patch Changes

- Updated dependencies [954ec71]
  - atom.io@0.46.0

## 0.3.19

### Patch Changes

- Updated dependencies [92769eb]
  - atom.io@0.45.5

## 0.3.18

### Patch Changes

- Updated dependencies [07e23e2]
- Updated dependencies [07e23e2]
- Updated dependencies [07e23e2]
  - atom.io@0.45.4

## 0.3.17

### Patch Changes

- Updated dependencies [cbc77d0]
- Updated dependencies [cbc77d0]
- Updated dependencies [cbc77d0]
  - atom.io@0.45.3

## 0.3.16

### Patch Changes

- Updated dependencies [bb3c09c]
  - atom.io@0.45.2

## 0.3.15

### Patch Changes

- Updated dependencies [70df246]
  - atom.io@0.45.1

## 0.3.14

### Patch Changes

- Updated dependencies [c72a165]
- Updated dependencies [7947236]
- Updated dependencies [3ae92e2]
  - atom.io@0.45.0

## 0.3.13

### Patch Changes

- Updated dependencies [d6fd8c2]
  - atom.io@0.44.15

## 0.3.12

### Patch Changes

- Updated dependencies [5ce6f7b]
- Updated dependencies [5ce6f7b]
- Updated dependencies [5ce6f7b]
  - atom.io@0.44.14

## 0.3.11

### Patch Changes

- Updated dependencies [8145d09]
- Updated dependencies [09e6be8]
  - atom.io@0.44.13

## 0.3.10

### Patch Changes

- Updated dependencies [a7d2b74]
  - atom.io@0.44.12

## 0.3.9

### Patch Changes

- Updated dependencies [f5d6f4d]
- Updated dependencies [f5d6f4d]
  - atom.io@0.44.11

## 0.3.8

### Patch Changes

- Updated dependencies [0e2faad]
  - atom.io@0.44.10

## 0.3.7

### Patch Changes

- Updated dependencies [68f85c6]
  - atom.io@0.44.9

## 0.3.6

### Patch Changes

- Updated dependencies [3f1d98a]
  - atom.io@0.44.8

## 0.3.5

### Patch Changes

- Updated dependencies [0ad6180]
- Updated dependencies [0ad6180]
  - atom.io@0.44.7

## 0.3.4

### Patch Changes

- Updated dependencies [98df48d]
- Updated dependencies [98df48d]
  - atom.io@0.44.6

## 0.3.3

### Patch Changes

- Updated dependencies [a844b25]
  - atom.io@0.44.5

## 0.3.2

### Patch Changes

- Updated dependencies [caae14e]
  - atom.io@0.44.4

## 0.3.1

### Patch Changes

- 05309fd: 🐛 Fix bug where CLI couldn't run `flightdeck kill`.

## 0.3.0

### Minor Changes

- b2007b9: ✨ `Flightdeck.kill()` (CLI: `flightdeck kill`) shuts down a flightdeck process running in the background.

### Patch Changes

- b2007b9: 💥 Instantiating Flightdeck through the TypeScript API now shuts down all services on process exit.

## 0.2.96

### Patch Changes

- Updated dependencies [93fd532]
  - comline@0.4.3
  - atom.io@0.44.3

## 0.2.95

### Patch Changes

- Updated dependencies [cc25032]
  - atom.io@0.44.3

## 0.2.94

### Patch Changes

- Updated dependencies [0e28cff]
  - atom.io@0.44.2

## 0.2.93

### Patch Changes

- Updated dependencies [f99df81]
  - atom.io@0.44.1

## 0.2.92

### Patch Changes

- Updated dependencies [c9803fd]
  - comline@0.4.2
  - atom.io@0.44.0

## 0.2.91

### Patch Changes

- Updated dependencies [442b401]
  - comline@0.4.1
  - atom.io@0.44.0

## 0.2.90

### Patch Changes

- Updated dependencies [9aa40f0]
- Updated dependencies [9aa40f0]
- Updated dependencies [9aa40f0]
  - comline@0.4.0
  - atom.io@0.44.0

## 0.2.89

### Patch Changes

- Updated dependencies [3893540]
  - comline@0.3.3
  - atom.io@0.44.0

## 0.2.88

### Patch Changes

- Updated dependencies [35486b1]
  - atom.io@0.44.0

## 0.2.87

### Patch Changes

- Updated dependencies [396ed3b]
  - atom.io@0.43.2

## 0.2.86

### Patch Changes

- Updated dependencies [f74e340]
  - atom.io@0.43.1

## 0.2.85

### Patch Changes

- Updated dependencies [164cf83]
  - atom.io@0.43.0

## 0.2.84

### Patch Changes

- Updated dependencies [37f6486]
  - atom.io@0.42.2

## 0.2.83

### Patch Changes

- Updated dependencies [6a37bde]
- Updated dependencies [6a37bde]
  - atom.io@0.42.1

## 0.2.82

### Patch Changes

- Updated dependencies [c2e8fb6]
  - atom.io@0.42.0

## 0.2.81

### Patch Changes

- Updated dependencies [44f90d8]
  - atom.io@0.41.1

## 0.2.80

### Patch Changes

- Updated dependencies [77794eb]
- Updated dependencies [77794eb]
  - atom.io@0.41.0

## 0.2.79

### Patch Changes

- Updated dependencies [e76f2e1]
  - atom.io@0.40.10

## 0.2.78

### Patch Changes

- Updated dependencies [57d9a11]
  - atom.io@0.40.9

## 0.2.77

### Patch Changes

- Updated dependencies [1ac962f]
  - atom.io@0.40.8

## 0.2.76

### Patch Changes

- f903d0e: ✨ Go-to-definition should now route to source files via source maps now shipped for type declarations.
- Updated dependencies [f903d0e]
  - safedeposit@0.1.2
  - comline@0.3.2
  - atom.io@0.40.7

## 0.2.75

### Patch Changes

- Updated dependencies [089fb5f]
  - atom.io@0.40.7
  - comline@0.3.1

## 0.2.74

### Patch Changes

- Updated dependencies [8a510f6]
  - atom.io@0.40.6

## 0.2.73

### Patch Changes

- Updated dependencies [521993c]
- Updated dependencies [0b45d0c]
  - atom.io@0.40.5

## 0.2.72

### Patch Changes

- Updated dependencies [cb4b78b]
  - atom.io@0.40.4

## 0.2.71

### Patch Changes

- Updated dependencies [9b5a3fa]
  - atom.io@0.40.3

## 0.2.70

### Patch Changes

- Updated dependencies [22703a6]
  - atom.io@0.40.2

## 0.2.69

### Patch Changes

- Updated dependencies [28f3c72]
  - atom.io@0.40.1

## 0.2.68

### Patch Changes

- Updated dependencies [549b0d6]
- Updated dependencies [549b0d6]
  - atom.io@0.40.0

## 0.2.67

### Patch Changes

- Updated dependencies [c9c6341]
- Updated dependencies [c9c6341]
  - atom.io@0.39.1

## 0.2.66

### Patch Changes

- Updated dependencies [376b088]
- Updated dependencies [376b088]
- Updated dependencies [376b088]
- Updated dependencies [376b088]
  - atom.io@0.39.0

## 0.2.65

### Patch Changes

- Updated dependencies [3f19f7e]
  - atom.io@0.38.2

## 0.2.64

### Patch Changes

- Updated dependencies [61c21d8]
  - atom.io@0.38.1

## 0.2.63

### Patch Changes

- Updated dependencies [eb7f647]
  - atom.io@0.38.0

## 0.2.62

### Patch Changes

- Updated dependencies [1486927]
  - atom.io@0.37.1

## 0.2.61

### Patch Changes

- Updated dependencies [06aebed]
  - atom.io@0.37.0

## 0.2.60

### Patch Changes

- Updated dependencies [36e1b76]
  - atom.io@0.36.3

## 0.2.59

### Patch Changes

- Updated dependencies [4516be7]
  - atom.io@0.36.2

## 0.2.58

### Patch Changes

- Updated dependencies [72f21f5]
  - atom.io@0.36.1

## 0.2.57

### Patch Changes

- Updated dependencies [5a5498d]
- Updated dependencies [5a5498d]
- Updated dependencies [5a5498d]
  - atom.io@0.36.0

## 0.2.56

### Patch Changes

- Updated dependencies [6baaffc]
  - atom.io@0.35.0

## 0.2.55

### Patch Changes

- Updated dependencies [0a20064]
  - atom.io@0.34.2

## 0.2.54

### Patch Changes

- Updated dependencies [3793608]
  - atom.io@0.34.1

## 0.2.53

### Patch Changes

- Updated dependencies [0bf335a]
  - atom.io@0.34.0

## 0.2.52

### Patch Changes

- Updated dependencies [3d35fe5]
  - atom.io@0.33.21

## 0.2.51

### Patch Changes

- Updated dependencies [6a25fd9]
  - atom.io@0.33.20

## 0.2.50

### Patch Changes

- Updated dependencies [3435018]
  - atom.io@0.33.19

## 0.2.49

### Patch Changes

- Updated dependencies [199600d]
  - atom.io@0.33.18

## 0.2.48

### Patch Changes

- Updated dependencies [0dbd502]
  - atom.io@0.33.17

## 0.2.47

### Patch Changes

- Updated dependencies [eb7c534]
  - atom.io@0.33.16

## 0.2.46

### Patch Changes

- Updated dependencies [ee3e02e]
  - atom.io@0.33.15

## 0.2.45

### Patch Changes

- Updated dependencies [208b4a9]
- Updated dependencies [208b4a9]
- Updated dependencies [208b4a9]
- Updated dependencies [208b4a9]
- Updated dependencies [208b4a9]
  - atom.io@0.33.14

## 0.2.44

### Patch Changes

- Updated dependencies [6fc9abf]
- Updated dependencies [6fc9abf]
  - atom.io@0.33.13

## 0.2.43

### Patch Changes

- Updated dependencies [8288ed6]
  - atom.io@0.33.12

## 0.2.42

### Patch Changes

- Updated dependencies [f7ce7b7]
  - atom.io@0.33.11

## 0.2.41

### Patch Changes

- Updated dependencies [5a8193d]
- Updated dependencies [5a8193d]
  - atom.io@0.33.10

## 0.2.40

### Patch Changes

- Updated dependencies [ba95e13]
  - atom.io@0.33.9

## 0.2.39

### Patch Changes

- Updated dependencies [ac830e1]
  - atom.io@0.33.8

## 0.2.38

### Patch Changes

- Updated dependencies [2d0483b]
  - atom.io@0.33.7

## 0.2.37

### Patch Changes

- Updated dependencies [f552fba]
- Updated dependencies [f552fba]
  - atom.io@0.33.6

## 0.2.36

### Patch Changes

- Updated dependencies [8f2e97a]
  - atom.io@0.33.5

## 0.2.35

### Patch Changes

- Updated dependencies [d26f8c5]
  - atom.io@0.33.4

## 0.2.34

### Patch Changes

- cb2596b: ⬆️ Use `zod/v4` (included in `zod@^3.25.0`).
- Updated dependencies [cb2596b]
  - comline@0.3.0
  - atom.io@0.33.3

## 0.2.33

### Patch Changes

- Updated dependencies [7bf6762]
  - atom.io@0.33.3

## 0.2.32

### Patch Changes

- 6c5da6b: 🚀 Reduce bundle size by not including dependency types.

## 0.2.31

### Patch Changes

- Updated dependencies [f008f47]
  - atom.io@0.33.2

## 0.2.30

### Patch Changes

- Updated dependencies [ff43a3d]
  - atom.io@0.33.1

## 0.2.29

### Patch Changes

- Updated dependencies [d654c2d]
  - atom.io@0.33.0

## 0.2.28

### Patch Changes

- 29c48a5: ♻️ Changed build vendor from `tsup` to `tsdown`.
- Updated dependencies [29c48a5]
  - safedeposit@0.1.1
  - comline@0.2.5
  - atom.io@0.32.4

## 0.2.27

### Patch Changes

- Updated dependencies [c8927e5]
  - comline@0.2.4
  - atom.io@0.32.4

## 0.2.26

### Patch Changes

- Updated dependencies [c5c9ae1]
  - comline@0.2.3
  - atom.io@0.32.4

## 0.2.25

### Patch Changes

- 2bcb0b2: ✨ Support asynchronous .stop() method in `cron 4.2.0`.

## 0.2.24

### Patch Changes

- Updated dependencies [23a9345]
  - atom.io@0.32.4

## 0.2.23

### Patch Changes

- comline@0.2.2
- atom.io@0.32.3

## 0.2.22

### Patch Changes

- comline@0.2.1
- atom.io@0.32.3

## 0.2.21

### Patch Changes

- Updated dependencies [9e9afe4]
- Updated dependencies [9e9afe4]
  - comline@0.2.0
  - atom.io@0.32.3

## 0.2.20

### Patch Changes

- Updated dependencies [93e1af1]
  - atom.io@0.32.3
  - comline@0.1.10

## 0.2.19

### Patch Changes

- bf686e6: ✨ Support `erasableSyntaxOnly`. Opens a path to import source code directly in later versions..
- Updated dependencies [bf686e6]
  - atom.io@0.32.2

## 0.2.18

### Patch Changes

- Updated dependencies [aca8fc3]
  - atom.io@0.32.1

## 0.2.17

### Patch Changes

- Updated dependencies [6734921]
- Updated dependencies [6734921]
- Updated dependencies [6734921]
- Updated dependencies [6734921]
  - atom.io@0.32.0

## 0.2.16

### Patch Changes

- Updated dependencies [a9d139b]
  - atom.io@0.31.1

## 0.2.15

### Patch Changes

- Updated dependencies [91f259e]
  - atom.io@0.31.0

## 0.2.14

### Patch Changes

- Updated dependencies [2743527]
- Updated dependencies [2743527]
- Updated dependencies [2743527]
  - comline@0.1.9
  - atom.io@0.30.7

## 0.2.13

### Patch Changes

- Updated dependencies [6771243]
  - comline@0.1.8
  - atom.io@0.30.7

## 0.2.12

### Patch Changes

- Updated dependencies [3057cd5]
- Updated dependencies [3057cd5]
- Updated dependencies [3057cd5]
  - safedeposit@0.1.0

## 0.2.11

### Patch Changes

- 635ef98: 🔧 Add repository declaration to manifest.
- Updated dependencies [635ef98]
  - safedeposit@0.0.2
  - comline@0.1.7

## 0.2.10

### Patch Changes

- 3e15317: ➕ Add dependency `safedeposit`, a type-hinted filesystem storage implementation.
- Updated dependencies [3e15317]
  - safedeposit@0.0.1

## 0.2.9

### Patch Changes

- Updated dependencies [31ccde2]
  - atom.io@0.30.7

## 0.2.8

### Patch Changes

- 0fe95c6: 🔊 Add leftpad to multiline logs.
- 0fe95c6: 🔊 Add clear log level of consistent lengths.

## 0.2.7

### Patch Changes

- 37d43c5: 🔇 Remove log level from log.

## 0.2.6

### Patch Changes

- 71de843: 🔊 Improved lnav format to read with a more regular pattern: `TIMESTAMP pid:package:service: [level] Message`

## 0.2.5

### Patch Changes

- 1c68bbb: ✨ FlightDeck now puts update from the command line parser into json log format. May add a variable that enables this mode in the future.
- 1c68bbb: ✨ Include a new option when instantiating `new FlightDeck`, called `jsonLogging`. When enabled, logs are sent to stdout in jsonl format (JSON parsable lines). A flightdeck_log.json format for lnav is included in the dist folder and can be installed with `lnav -i node_modules/flightdeck/dist/flightdeck_log.json`.
- Updated dependencies [1c68bbb]
  - atom.io@0.30.6

## 0.2.4

### Patch Changes

- Updated dependencies [b17d2d3]
  - atom.io@0.30.5

## 0.2.3

### Patch Changes

- Updated dependencies [93b721c]
  - atom.io@0.30.4

## 0.2.2

### Patch Changes

- Updated dependencies [8f6fc6c]
  - atom.io@0.30.3

## 0.2.1

### Patch Changes

- 02617b1: ✨ Add an option `scripts.checkAvailablity` to FlightDeck which takes a single argument, the new package version. Exit code 0 to confirm that the version is available; exit code 1 to keep trying.

## 0.2.0

### Minor Changes

- 6ec8f2d: 💥 BREAKING CHANGE: Processes managed by flight-deck are now expected to self-close when sent the signal `"timeToStop"` via IPC.

## 0.1.3

### Patch Changes

- Updated dependencies [a9d15f3]
  - atom.io@0.30.2

## 0.1.2

### Patch Changes

- Updated dependencies [331800a]
- Updated dependencies [331800a]
  - atom.io@0.30.1
  - comline@0.1.6

## 0.1.1

### Patch Changes

- comline@0.1.5

## 0.1.0

### Minor Changes

- 9bf38b2: 💥 BREAKING CHANGE: The secret the flightdeck server held for authentication with an update reporter (Klaxon) was previously sought as a config option "secret". Now it is an optional environment variable "FLIGHTDECK_SECRET". If the variable is not set, the server will not run and a warning will be logged.
- 9bf38b2: 💥 BREAKING CHANGE: The port the flightdeck server ran on was previously sought as an environment variable "PORT". It is now an optional config option "port".

## 0.0.15

### Patch Changes

- 1534303: 🔊 Add command line logs.
- Updated dependencies [1534303]
  - comline@0.1.4

## 0.0.14

### Patch Changes

- c111c9a: 🔊 Added a log for when an unauthorized Klaxon request hits the flightdeck server.

## 0.0.13

### Patch Changes

- comline@0.1.3

## 0.0.12

### Patch Changes

- Updated dependencies [0098170]
  - comline@0.1.2

## 0.0.11

### Patch Changes

- Updated dependencies [a8781d3]
- Updated dependencies [a8781d3]
  - atom.io@0.30.0

## 0.0.10

### Patch Changes

- Updated dependencies [fda0419]
  - atom.io@0.29.5

## 0.0.9

### Patch Changes

- Updated dependencies [8731eb0]
  - atom.io@0.29.4

## 0.0.8

### Patch Changes

- Updated dependencies [072a7fb]
  - atom.io@0.29.3

## 0.0.7

### Patch Changes

- e9e479d: 🐛 FlightDeck now sends a "SIGINT" to the processes it kills.

## 0.0.6

### Patch Changes

- 64adab0: 💥 Only pass a string to spawn a process.

## 0.0.5

### Patch Changes

- 3d2d7f9: 💥 Outsourced package management for compatibility with npm.

## 0.0.4

### Patch Changes

- 4f49c6b: ✏️ Fix inconsistent casing of the word "flightdeck" in the option "flightdeckRootDir".
- 4f49c6b: 🐛 Only allow 3 retries, inadvertently allowed 4 previously by a on OBO error.
- 4f49c6b: 🔊 Greatly improved the consistency of flightdeck's logs.

## 0.0.3

### Patch Changes

- fb286da: ✨ Allow for multiple executable services in a single flightdeck.
- b88e7eb: ✨ Add the new "Klaxon" module for notifying flightdeck servers.
- d5bbb78: 🐛 Switched the flightdeck server to HTTP/1.1 from HTTP/2. Nginx does not offer sufficient HTTP/2 support.
- Updated dependencies [b88e7eb]
- Updated dependencies [fb286da]
  - comline@0.1.1
  - atom.io@0.29.2

## 0.0.2

### Patch Changes

- Updated dependencies [d9e8e77]
- Updated dependencies [d9e8e77]
  - atom.io@0.29.1

## 0.0.1

### Patch Changes

- 05f66ce: 📝 Add a readme to flightdeck.
- Updated dependencies [05f66ce]
  - comline@0.1.0
