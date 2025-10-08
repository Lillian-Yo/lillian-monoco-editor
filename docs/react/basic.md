---
title: 基础使用
order: 1
group:
  title: React
  order: 2
---

# React 基础使用

本文介绍如何在 React 项目中使用 Monaco Editor。

## 安装

```bash
npm install @monaco-editor-wrapper/react monaco-editor
```

## 基本示例

```tsx
import React, { useState } from 'react';
import { MonacoEditor } from '@monaco-editor-wrapper/react';

export default function BasicExample() {
  const [code, setCode] = useState(`function hello() {
  console.log('Hello, Monaco!');
}

hello();`);

  return (
    <div style={{ height: '400px' }}>
      <MonacoEditor
        value={code}
        language="javascript"
        theme="vs-dark"
        onChange={(value) => setCode(value)}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
        }}
      />
    </div>
  );
}
```

<code src="../../examples/react-basic-demo.tsx"></code>

## Props

### value

- 类型: `string`
- 默认值: `''`
- 描述: 编辑器的初始内容

```tsx
<MonacoEditor value="const x = 1;" />
```

### language

- 类型: `string`
- 默认值: `'javascript'`
- 描述: 编辑器语言模式

```tsx
<MonacoEditor language="typescript" />
```

支持的语言：`javascript`, `typescript`, `html`, `css`, `json`, `python`, `java`, `cpp`, `sql`, `markdown` 等

### theme

- 类型: `'vs' | 'vs-dark' | 'hc-black'`
- 默认值: `'vs'`
- 描述: 编辑器主题

```tsx
<MonacoEditor theme="vs-dark" />
```

### onChange

- 类型: `(value: string) => void`
- 描述: 内容变化回调

```tsx
<MonacoEditor
  onChange={(value) => {
    console.log('Code changed:', value);
  }}
/>
```

### onMount

- 类型: `(editor: monaco.editor.IStandaloneCodeEditor) => void`
- 描述: 编辑器挂载完成回调

```tsx
<MonacoEditor
  onMount={(editor) => {
    console.log('Editor mounted:', editor);
    // 可以在这里调用 Monaco API
    editor.focus();
  }}
/>
```

### options

- 类型: `monaco.editor.IStandaloneEditorConstructionOptions`
- 描述: Monaco 编辑器配置选项

```tsx
<MonacoEditor
  options={{
    readOnly: false,
    minimap: { enabled: false },
    fontSize: 14,
    lineNumbers: 'on',
    wordWrap: 'on',
    scrollBeyondLastLine: false,
  }}
/>
```

### width / height

- 类型: `string | number`
- 默认值: `'100%'` / `'500px'`
- 描述: 编辑器尺寸

```tsx
<MonacoEditor width="800px" height="600px" />
```

### workerConfig

- 类型: `WorkerConfig[]`
- 描述: 自定义 Worker 配置

```tsx
<MonacoEditor
  workerConfig={[
    {
      label: 'typescript',
      path: '/custom/ts.worker.js',
    },
  ]}
/>
```

## Ref API

使用 `ref` 访问编辑器实例和方法：

```tsx
import { useRef } from 'react';
import { MonacoEditor, MonacoEditorRef } from '@monaco-editor-wrapper/react';

function App() {
  const editorRef = useRef<MonacoEditorRef>(null);

  const handleFormat = () => {
    editorRef.current?.editor
      ?.getAction('editor.action.formatDocument')
      ?.run();
  };

  const handleGetValue = () => {
    const value = editorRef.current?.getValue();
    console.log('Current value:', value);
  };

  return (
    <>
      <button onClick={handleFormat}>格式化</button>
      <button onClick={handleGetValue}>获取内容</button>
      <MonacoEditor ref={editorRef} />
    </>
  );
}
```

### Ref 方法

#### editor

- 类型: `monaco.editor.IStandaloneCodeEditor | null`
- 描述: Monaco 编辑器实例

```tsx
const editor = editorRef.current?.editor;
editor?.focus();
```

#### getValue()

- 类型: `() => string | undefined`
- 描述: 获取编辑器当前内容

```tsx
const value = editorRef.current?.getValue();
```

#### setValue(value: string)

- 类型: `(value: string) => void`
- 描述: 设置编辑器内容

```tsx
editorRef.current?.setValue('new code');
```

#### focus()

- 类型: `() => void`
- 描述: 聚焦编辑器

```tsx
editorRef.current?.focus();
```

#### layout()

- 类型: `() => void`
- 描述: 重新布局编辑器（容器大小改变时调用）

```tsx
editorRef.current?.layout();
```

## 常见用例

### 只读模式

```tsx
<MonacoEditor
  value={code}
  options={{ readOnly: true }}
/>
```

### 差异编辑器

Monaco Editor Wrapper 目前只支持单编辑器模式。如需差异编辑器，请直接使用 Monaco Editor API。

### 主题切换

```tsx
function App() {
  const [theme, setTheme] = useState<'vs' | 'vs-dark'>('vs');

  return (
    <>
      <button onClick={() => setTheme(theme === 'vs' ? 'vs-dark' : 'vs')}>
        切换主题
      </button>
      <MonacoEditor theme={theme} />
    </>
  );
}
```

### 语言切换

```tsx
function App() {
  const [language, setLanguage] = useState('javascript');

  return (
    <>
      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        <option value="javascript">JavaScript</option>
        <option value="typescript">TypeScript</option>
        <option value="python">Python</option>
        <option value="java">Java</option>
      </select>
      <MonacoEditor language={language} />
    </>
  );
}
```

### 自动保存

```tsx
import { useEffect, useState } from 'react';

function App() {
  const [code, setCode] = useState(
    localStorage.getItem('code') || '// Start coding...'
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('code', code);
    }, 1000);

    return () => clearTimeout(timer);
  }, [code]);

  return (
    <MonacoEditor
      value={code}
      onChange={setCode}
    />
  );
}
```

## 下一步

- 查看 [高级用法](/react/advanced) 了解更多功能
- 学习 [自定义语言](/guide/custom-language) 注册
- 阅读 [API 文档](/api/react) 了解完整 API
