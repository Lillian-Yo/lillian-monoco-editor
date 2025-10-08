# @monaco-editor-wrapper/vue

Vue 3 wrapper for Monaco Editor with TypeScript support.

## Installation

```bash
pnpm add @monaco-editor-wrapper/vue
```

## Usage

```vue
<template>
  <MonacoEditor
    v-model="code"
    language="javascript"
    theme="vs-dark"
    :height="600"
  />
</template>

<script setup>
import { ref } from 'vue';
import { MonacoEditor } from '@monaco-editor-wrapper/vue';

const code = ref("console.log('Hello World');");
</script>
```

See main README for more details.
