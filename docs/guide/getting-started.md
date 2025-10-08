---
title: 快速开始
order: 1
group:
  title: 指南
  order: 1
---

# 快速开始

本指南将帮助你在 5 分钟内开始使用 Monaco Editor Wrapper。

## 安装

根据你使用的框架，选择对应的包：

### React 项目

```bash
npm install @monaco-editor-wrapper/react monaco-editor
# 或
yarn add @monaco-editor-wrapper/react monaco-editor
# 或
pnpm add @monaco-editor-wrapper/react monaco-editor
```

### Vue3 项目

```bash
npm install @monaco-editor-wrapper/vue monaco-editor
# 或
yarn add @monaco-editor-wrapper/vue monaco-editor
# 或
pnpm add @monaco-editor-wrapper/vue monaco-editor
```

## 基础使用

### React

创建一个简单的代码编辑器：

```tsx
import React, { useState } from 'react';
import { MonacoEditor } from '@monaco-editor-wrapper/react';

export default function App() {
  const [code, setCode] = useState(`function hello() {
  console.log('Hello Monaco!');
}`);

  return (
    <div style={{ height: '100vh', padding: '20px' }}>
      <h1>我的代码编辑器</h1>
      <MonacoEditor
        value={code}
        language="javascript"
        theme="vs-dark"
        onChange={(newValue) => setCode(newValue)}
        height="500px"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
        }}
      />
    </div>
  );
}
```

### Vue3

创建一个简单的代码编辑器：

```vue
<template>
  <div style="height: 100vh; padding: 20px">
    <h1>我的代码编辑器</h1>
    <MonacoEditor
      v-model="code"
      language="javascript"
      theme="vs-dark"
      height="500px"
      :options="{
        minimap: { enabled: false },
        fontSize: 14,
      }"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { MonacoEditor } from '@monaco-editor-wrapper/vue';

const code = ref(`function hello() {
  console.log('Hello Monaco!');
}`);
</script>
```

## 初始化 Web Workers

为了获得最佳性能和功能支持（如 TypeScript 智能提示），需要在应用启动时初始化 Web Workers：

### React

```javascript
// main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { setupWorkers } from '@monaco-editor-wrapper/react';
import App from './App'; // 你的应用组件

// 在渲染应用前初始化 Workers
setupWorkers();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### Vue3

```javascript
// main.ts
import { createApp } from 'vue';
import { setupWorkers } from '@monaco-editor-wrapper/vue';
import App from './App.vue'; // 你的应用组件

// 在创建应用前初始化 Workers
setupWorkers();

createApp(App).mount('#app');
```

## 常用配置

### 主题

Monaco Editor 内置三种主题：

- `vs` - 浅色主题（默认）
- `vs-dark` - 深色主题
- `hc-black` - 高对比度主题

```tsx
<MonacoEditor theme="vs-dark" />
```

### 语言

支持的常用语言：

- `javascript` / `typescript`
- `html` / `css` / `json`
- `python` / `java` / `cpp`
- `markdown` / `sql` / `shell`
- 更多...

```tsx
<MonacoEditor language="typescript" />
```

### 编辑器选项

Monaco Editor 提供了丰富的配置选项：

```tsx
<MonacoEditor
  options={{
    // 只读模式
    readOnly: false,

    // 显示行号
    lineNumbers: 'on',

    // 自动换行
    wordWrap: 'on',

    // 禁用迷你地图
    minimap: { enabled: false },

    // 字体大小
    fontSize: 14,

    // Tab 大小
    tabSize: 2,

    // 滚动条
    scrollBeyondLastLine: false,

    // 自动保存
    automaticLayout: true,
  }}
/>
```

完整的配置选项请参考 [Monaco Editor 官方文档](https://microsoft.github.io/monaco-editor/api/interfaces/monaco.editor.IStandaloneEditorConstructionOptions.html)。

## 获取编辑器实例

有时你需要直接访问 Monaco Editor 实例来调用高级 API：

### React

```jsx
import { useRef } from 'react';
import { MonacoEditor } from '@monaco-editor-wrapper/react';

function App() {
  const editorRef = useRef(null);

  const handleMount = (editor) => {
    // 编辑器挂载完成，可以调用 Monaco API
    console.log('Editor mounted:', editor);

    // 例如：设置光标位置
    editor.setPosition({ lineNumber: 1, column: 1 });
  };

  const handleFormat = () => {
    // 使用 ref 访问编辑器
    if (editorRef.current?.editor) {
      editorRef.current.editor.getAction('editor.action.formatDocument')?.run();
    }
  };

  return (
    <>
      <button onClick={handleFormat}>格式化代码</button>
      <MonacoEditor
        ref={editorRef}
        onMount={handleMount}
        value="const x=1;"
        language="javascript"
      />
    </>
  );
}
```

### Vue3

```html
<template>
  <div>
    <button @click="handleFormat">格式化代码</button>
    <MonacoEditor
      ref="editorRef"
      v-model="code"
      language="javascript"
      @mount="handleMount"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { MonacoEditor } from '@monaco-editor-wrapper/vue';

const editorRef = ref();
const code = ref('const x=1;');

const handleMount = (editor) => {
  console.log('Editor mounted:', editor);
  editor.setPosition({ lineNumber: 1, column: 1 });
};

const handleFormat = () => {
  if (editorRef.value?.editor) {
    editorRef.value.editor.getAction('editor.action.formatDocument')?.run();
  }
};
</script>
```

## 下一步

- 📖 查看 [React 示例](/react/basic) 了解更多 React 用法
- 📖 查看 [Vue 示例](/vue/basic) 了解更多 Vue 用法
- 🔧 学习如何 [注册自定义语言](/guide/custom-language)
- 📚 阅读 [API 文档](/api/core) 了解完整 API
