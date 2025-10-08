---
hero:
  title: Monaco Editor Wrapper
  description: 为 React 和 Vue3 提供的 Monaco Editor 包装库，支持 Web Worker 优化、TypeScript 和自定义语言
  actions:
    - text: 快速开始
      link: /guide/getting-started
    - text: 组件文档
      link: /react/basic
features:
  - icon: 🎯
    title: 多框架支持
    description: 同时支持 React 和 Vue3，提供一致的 API 体验
  - icon: ⚡️
    title: 性能优化
    description: 内置 Web Worker 支持，提升大文件编辑性能
  - icon: 🎨
    title: TypeScript 优先
    description: 完整的 TypeScript 类型定义，提供优秀的开发体验
  - icon: 🔧
    title: 自定义语言
    description: 轻松注册自定义语言，支持语法高亮和代码补全
  - icon: 📦
    title: Monorepo 架构
    description: 基于 pnpm workspace，核心逻辑共享
  - icon: 🌈
    title: 开箱即用
    description: 预配置好的编辑器选项，开箱即可使用
---

## 📦 安装

```bash
# React
npm install @monaco-editor-wrapper/react monaco-editor

# Vue3
npm install @monaco-editor-wrapper/vue monaco-editor
```

## 🚀 快速开始

**React 示例：**

```jsx
import { MonacoEditor } from '@monaco-editor-wrapper/react';

function App() {
  const [code, setCode] = React.useState('console.log("Hello Monaco")');
  return <MonacoEditor value={code} language="javascript" theme="vs-dark" />;
}
```

**Vue3 示例：**

```html
<template>
  <MonacoEditor v-model="code" language="javascript" theme="vs-dark" />
</template>

<script setup>
import { ref } from 'vue';
import { MonacoEditor } from '@monaco-editor-wrapper/vue';
const code = ref('console.log("Hello Monaco")');
</script>
```

### 🎯 统一的核心逻辑

所有 Monaco Editor 相关逻辑都封装在 `@monaco-editor-wrapper/core` 包中，React 和 Vue 包只是轻量级的框架适配层。

### ⚡️ Web Worker 优化

内置 Web Worker 配置，自动处理语言服务（TypeScript、JSON、CSS、HTML 等）。

### 🔧 自定义语言支持

轻松添加自定义语言支持，包括语法高亮和智能补全。已预置 Apache Spark SQL 语言支持（300+ 关键字，200+ 函数）。

---

## 📚 文档导航

- [快速开始](/guide/getting-started) - 5 分钟上手指南
- [React 文档](/react/basic) - React 组件完整文档
- [Vue 文档](/vue/basic) - Vue3 组件完整文档
- [API 参考](/api/core) - 完整 API 文档
- [自定义语言](/guide/custom-language) - 注册自定义语言教程

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

**License:** MIT | **浏览器支持:** Chrome/Firefox/Safari/Edge 最新版本
