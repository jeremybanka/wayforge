# tsdoc.json

## 0.6.13

### Patch Changes

- 32d3cdf: Include the TypeScript 6 compiler API as a runtime dependency so `compileDocs` works in projects using TypeScript 7 or without a separate TypeScript installation.

## 0.6.12

### Patch Changes

- 1de0695: Generate package READMEs from MDX with Galley 0.1.4 and Tonnage 0.4.0, using its Comment component for the generated-file notice, keeping bundle reports alongside the documentation and rendering import names as Markdown inline code.

## 0.6.11

### Patch Changes

- 413ab8f: Configure platform-specific Tonnage measurements, move the existing bundle-size reports to the end of each package README, and enforce report freshness in CI.

## 0.6.10

### Patch Changes

- 5c9016d: Replace Bundlephobia badges with exact Tonnage bundle-size reports.

## 0.6.9

### Patch Changes

- 7b66e63: License all first-party code and assets under the Mozilla Public License 2.0 and include the license notice in published packages.

## 0.6.8

### Patch Changes

- cbf71b9: Drop the direct `colors` dependency in favor of `styleText` from `node:util`.

## 0.6.7

### Patch Changes

- d693474: 🐛 Removed several large dependencies from bundle.

## 0.6.6

### Patch Changes

- 93e1af1: 📝 Update README.md.

## 0.6.5

### Patch Changes

- 91f259e: 🐛 Support `TypeParameter` in class declarations.

## 0.6.4

### Patch Changes

- 635ef98: 🔧 Add repository declaration to manifest.

## 0.6.3

### Patch Changes

- b17d2d3: ✨ Now fully compatible with React ^19.
