# AI-Assisted Math Package Instructions

## What this project is
- A small ESM npm package named `ai-assisted-math`.
- Provides core math utilities: `add`, `subtract`, `multiply`, and `divide`.
- Designed so consumers can import the full package or only a single function.

## Key files
- `package.json` — package metadata and export map
- `src/index.js` — re-exports all functions
- `src/add.js`
- `src/subtract.js`
- `src/multiply.js`
- `src/divide.js`

## Important conventions
- The package uses `type: "module"`.
- It exposes separate entrypoints via `exports`:
  - `ai-assisted-math`
  - `ai-assisted-math/add`
  - `ai-assisted-math/subtract`
  - `ai-assisted-math/multiply`
  - `ai-assisted-math/divide`
- Default exports are supported in each function file, but named exports are preferred for clarity.

## Usage guidance for agents
- When asked to add or modify a function, update the matching file in `src/`.
- When asked to change package exports, update `package.json` and keep the `src/index.js` aggregate exports in sync.
- There are currently no build or test scripts defined in `package.json`.

## Notes
- Keep the implementation minimal and focused on pure math utilities.
- Do not add framework-specific logic or unrelated package concerns.
