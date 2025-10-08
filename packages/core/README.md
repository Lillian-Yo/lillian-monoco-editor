# @monaco-editor-wrapper/core

Core functionality for Monaco Editor wrappers.

## Installation

```bash
pnpm add @monaco-editor-wrapper/core
```

## Usage

This package is typically used internally by the React and Vue wrappers, but can also be used directly.

```typescript
import { EditorManager, setupWorkers, registerCustomLanguage } from '@monaco-editor-wrapper/core';

// Setup workers
setupWorkers();

// Create editor
const container = document.getElementById('editor');
const manager = new EditorManager(container, {
  value: 'console.log("Hello");',
  language: 'javascript',
});
const editor = manager.create();
```

See main README for more details.
