# @monaco-editor-wrapper/react

React wrapper for Monaco Editor with TypeScript support.

## Installation

```bash
pnpm add @monaco-editor-wrapper/react
```

## Usage

```tsx
import { MonacoEditor } from '@monaco-editor-wrapper/react';

function App() {
  return (
    <MonacoEditor
      value="console.log('Hello World');"
      language="javascript"
      theme="vs-dark"
      height="600px"
      onChange={(value) => console.log(value)}
    />
  );
}
```

See main README for more details.
