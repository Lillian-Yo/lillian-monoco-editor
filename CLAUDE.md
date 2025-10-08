# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Monaco Editor wrapper library providing React and Vue3 components with Web Worker optimization, TypeScript support, and custom language capabilities.

## Build Commands

```bash
# Install dependencies
pnpm install

# Build all packages (builds in dependency order: core → react/vue)
pnpm build

# Watch mode for development
pnpm dev

# Version management with Changeset
pnpm changeset        # Create a changeset
pnpm version          # Bump versions based on changesets
pnpm release          # Build and publish packages
```

## Monorepo Architecture

This is a pnpm workspace monorepo with three packages:

### `packages/core`
The foundation package containing all shared logic:
- **EditorManager** (`editor-manager.ts`): Core class wrapping Monaco editor instance with methods like `create()`, `getValue()`, `setValue()`, `setLanguage()`, `setTheme()`, `dispose()`, `layout()`, `focus()`
- **Language Provider** (`language-provider.ts`): Functions for custom language registration:
  - `registerCustomLanguage()`: Registers language with Monaco, sets up tokens provider and completion provider
  - `createKeywordCompletionProvider()`: Helper to create completion items from keyword list
  - `createSimpleTokensProvider()`: Helper to create Monarch tokenizer from keywords/operators
- **Worker Loader** (`worker-loader.ts`): Configures Monaco's Web Worker environment
  - `setupWorkers()`: Sets up worker paths for language services (json, css, html, typescript, etc.)
  - `getCDNWorkerConfig()`: Alternative CDN-based worker configuration

### `packages/react`
React wrapper that consumes `@monaco-editor-wrapper/core`:
- **MonacoEditor.tsx**: React component using `forwardRef` pattern
- Creates EditorManager instance in useEffect (mount only)
- Exposes imperative handle: `{ editor, getValue, setValue, focus, layout }`
- Props: value, language, theme, options, onChange, onMount, workerConfig, width, height
- Re-exports all core utilities

### `packages/vue`
Vue3 wrapper that consumes `@monaco-editor-wrapper/core`:
- **MonacoEditor.vue**: Composition API component with `<script setup>`
- Uses `v-model` binding via `modelValue` prop and `update:modelValue` emit
- defineExpose: `{ editor, getValue, setValue, focus, layout, getEditor }`
- Props: modelValue, language, theme, options, workerConfig, width, height
- Emits: `update:modelValue`, `mount`
- Re-exports all core utilities

## Key Architectural Patterns

1. **Shared Core Logic**: All Monaco editor logic lives in `core` package. Framework packages are thin wrappers.

2. **Workspace Dependencies**: React and Vue packages depend on core via `workspace:*` protocol in package.json.

3. **Worker Initialization**: Workers are set up once globally via `setupWorkers()` before editor creation. Both frameworks call this in their mount lifecycle.

4. **EditorManager Pattern**: Framework components create an EditorManager instance, call `create()` to get the Monaco editor, then use manager methods for operations.

5. **Custom Language Flow**:
   - User calls `registerCustomLanguage()` (typically in onMount/mount callback)
   - Internally registers with `monaco.languages.register()`
   - Sets Monarch tokens provider with `setMonarchTokensProvider()`
   - Registers completion provider with `registerCompletionItemProvider()`

6. **TypeScript Configuration**: Base tsconfig compiles to CommonJS with `module: "commonjs"`. All packages output to `dist/` with declaration files.

## Development Workflow

When adding features to editor components:
1. Add shared logic to `core` package first
2. Export from `core/src/index.ts`
3. Import and use in React/Vue wrappers
4. Both wrappers should maintain API parity where possible

When modifying the build:
- Each package has its own tsconfig extending from root `tsconfig.base.json`
- Build command runs `pnpm -r --filter './packages/*' run build` to build all packages
- Core must build before React/Vue since they depend on it
