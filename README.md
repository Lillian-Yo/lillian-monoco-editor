# Monaco Editor Wrapper

🚀 为 React 和 Vue3 提供的 Monaco Editor 包装库，支持 Web Worker 优化、TypeScript 和自定义语言。

[![npm version](https://img.shields.io/npm/v/@monaco-editor-wrapper/react.svg)](https://www.npmjs.com/package/@monaco-editor-wrapper/react)
[![License](https://img.shields.io/npm/l/@monaco-editor-wrapper/react.svg)](https://github.com/yourusername/monaco-editor-wrapper/blob/main/LICENSE)

## ✨ 特性

- 🎯 **多框架支持** - 同时支持 React 和 Vue3，提供一致的 API 体验
- ⚡️ **性能优化** - 内置 Web Worker 支持，提升大文件编辑性能
- 🎨 **TypeScript 优先** - 完整的 TypeScript 类型定义
- 🔧 **自定义语言** - 轻松注册自定义语言，支持语法高亮和代码补全
- 📦 **Monorepo 架构** - 基于 pnpm workspace，核心逻辑共享
- 🌈 **开箱即用** - 预配置好的编辑器选项
- 💡 **内置 Spark SQL** - 预置 Apache Spark SQL 语言支持（300+ 关键字，200+ 函数）

## 项目结构

```
lillian-monaco-editor/
├── packages/
│   ├── core/              # 核心包（共享逻辑）
│   ├── react/             # React 组件
│   └── vue/               # Vue3 组件
├── pnpm-workspace.yaml
└── package.json
```

## 安装

### 安装依赖

```bash
pnpm install
```

### 构建所有包

```bash
pnpm build
```

## 使用

### React 版本

```tsx
import { MonacoEditor, registerCustomLanguage, createKeywordCompletionProvider } from '@monaco-editor-wrapper/react';
import { useRef } from 'react';

function App() {
  const editorRef = useRef(null);

  const handleMount = (editor) => {
    console.log('Editor mounted:', editor);

    // 注册自定义语言
    registerCustomLanguage(
      {
        id: 'myLang',
        extensions: ['.mylang'],
        aliases: ['MyLang'],
      },
      undefined,
      createKeywordCompletionProvider(['keyword1', 'keyword2'])
    );
  };

  return (
    <MonacoEditor
      ref={editorRef}
      value="console.log('Hello World');"
      language="javascript"
      theme="vs-dark"
      height="600px"
      onChange={(value) => console.log(value)}
      onMount={handleMount}
    />
  );
}
```

### Vue3 版本

```vue
<template>
  <MonacoEditor
    ref="editorRef"
    v-model="code"
    language="javascript"
    theme="vs-dark"
    :height="600"
    @mount="handleMount"
  />
</template>

<script setup>
import { ref } from 'vue';
import { MonacoEditor, registerCustomLanguage, createKeywordCompletionProvider } from '@monaco-editor-wrapper/vue';

const editorRef = ref(null);
const code = ref("console.log('Hello World');");

const handleMount = (editor) => {
  console.log('Editor mounted:', editor);

  // 注册自定义语言
  registerCustomLanguage(
    {
      id: 'myLang',
      extensions: ['.mylang'],
      aliases: ['MyLang'],
    },
    undefined,
    createKeywordCompletionProvider(['keyword1', 'keyword2'])
  );
};
</script>
```

## 自定义语言示例

```typescript
import {
  registerCustomLanguage,
  createSimpleTokensProvider,
  createKeywordCompletionProvider,
} from '@monaco-editor-wrapper/react'; // 或 '@monaco-editor-wrapper/vue'

// 定义语法高亮规则
const tokensProvider = createSimpleTokensProvider({
  keywords: ['function', 'if', 'else', 'return', 'var', 'let', 'const'],
  operators: ['+', '-', '*', '/', '=', '==', '==='],
});

// 定义代码提示
const completionProvider = createKeywordCompletionProvider([
  'function',
  'if',
  'else',
  'return',
  'console.log',
]);

// 注册自定义语言
registerCustomLanguage(
  {
    id: 'mylang',
    extensions: ['.mylang'],
    aliases: ['MyLanguage'],
  },
  tokensProvider,
  completionProvider
);
```

## Web Worker 配置

默认情况下，Monaco Editor 会自动使用 Web Worker 加载语言服务。你也可以自定义 Worker 配置：

```typescript
import { setupWorkers } from '@monaco-editor-wrapper/core';

// 自定义 Worker 配置
setupWorkers([
  {
    label: 'myLang',
    workerPath: '/path/to/my-lang.worker.js',
  },
]);
```

## API

### MonacoEditor Props (React)

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| value | string | '' | 编辑器内容 |
| language | string | 'javascript' | 语言模式 |
| theme | string | 'vs-dark' | 主题 |
| options | EditorOptions | {} | 编辑器配置 |
| onChange | (value: string) => void | - | 内容变化回调 |
| onMount | (editor) => void | - | 编辑器挂载回调 |
| width | string \| number | '100%' | 宽度 |
| height | string \| number | '500px' | 高度 |

### MonacoEditor Props (Vue3)

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | string | '' | 编辑器内容（支持 v-model） |
| language | string | 'javascript' | 语言模式 |
| theme | string | 'vs-dark' | 主题 |
| options | EditorOptions | {} | 编辑器配置 |
| width | string \| number | '100%' | 宽度 |
| height | string \| number | '500px' | 高度 |

### 方法

- `getValue()` - 获取编辑器内容
- `setValue(value: string)` - 设置编辑器内容
- `focus()` - 聚焦编辑器
- `layout()` - 重新布局编辑器
- `getEditor()` - 获取 Monaco Editor 实例

## 📚 文档

查看完整文档和在线演示：

```bash
# 启动文档站点
pnpm docs:dev

# 构建文档
pnpm docs:build

# 预览构建后的文档
pnpm docs:preview
```

访问 http://localhost:8000 查看在线文档和交互式演示。

## 🛠️ 开发

```bash
# 安装依赖
pnpm install

# 构建所有包
pnpm build

# 开发模式（watch）
pnpm dev

# 启动文档站点
pnpm docs:dev
```

## 📝 版本管理

使用 Changeset 进行版本管理：

```bash
# 创建变更集
pnpm changeset

# 更新版本
pnpm version

# 发布
pnpm release
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🙏 致谢

- [Monaco Editor](https://github.com/microsoft/monaco-editor) - 由 Microsoft 开发的优秀代码编辑器
- [dumi](https://d.umijs.org/) - React 组件库文档工具

---

如果这个项目对你有帮助，请给一个 ⭐️ Star！
