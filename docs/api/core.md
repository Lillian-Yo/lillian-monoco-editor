---
title: Core API
order: 1
group:
  title: API 文档
  order: 4
---

# Core API

`@monaco-editor-wrapper/core` 包提供了所有核心功能和类型定义。

## EditorManager

编辑器管理器类，封装了 Monaco Editor 的核心操作。

### 构造函数

```typescript
constructor(
  container: HTMLElement,
  options?: EditorOptions
)
```

**参数：**
- `container`: 编辑器容器元素
- `options`: 编辑器配置选项

**示例：**

```typescript
import { EditorManager } from '@monaco-editor-wrapper/core';

const container = document.getElementById('editor');
const manager = new EditorManager(container, {
  value: 'console.log("Hello");',
  language: 'javascript',
  theme: 'vs-dark',
});
```

### 方法

#### create()

创建编辑器实例。

```typescript
create(): monaco.editor.IStandaloneCodeEditor
```

**返回：** Monaco 编辑器实例

**示例：**

```typescript
const editor = manager.create();
```

#### getValue()

获取编辑器当前内容。

```typescript
getValue(): string | undefined
```

**返回：** 编辑器内容

#### setValue(value: string)

设置编辑器内容。

```typescript
setValue(value: string): void
```

**参数：**
- `value`: 新的内容

#### setLanguage(language: string)

设置编辑器语言模式。

```typescript
setLanguage(language: string): void
```

**参数：**
- `language`: 语言 ID（如 'javascript', 'typescript' 等）

#### setTheme(theme: string)

设置编辑器主题。

```typescript
setTheme(theme: string): void
```

**参数：**
- `theme`: 主题名称（'vs' | 'vs-dark' | 'hc-black'）

#### dispose()

销毁编辑器实例，释放资源。

```typescript
dispose(): void
```

⚠️ **重要：** 组件卸载时务必调用此方法以避免内存泄漏。

#### layout()

重新计算编辑器布局（容器大小改变时调用）。

```typescript
layout(): void
```

#### focus()

聚焦编辑器。

```typescript
focus(): void
```

## Worker 配置

### setupWorkers()

初始化 Monaco Editor 的 Web Workers。

```typescript
function setupWorkers(customWorkers?: WorkerConfig[]): void
```

**参数：**
- `customWorkers`: 可选的自定义 Worker 配置数组

**示例：**

```typescript
import { setupWorkers } from '@monaco-editor-wrapper/core';

// 使用默认配置
setupWorkers();

// 使用自定义配置
setupWorkers([
  {
    label: 'typescript',
    path: '/custom-workers/ts.worker.js',
  },
]);
```

### getCDNWorkerConfig()

获取基于 CDN 的 Worker 配置（适用于不打包 Workers 的场景）。

```typescript
function getCDNWorkerConfig(cdnUrl?: string): void
```

**参数：**
- `cdnUrl`: CDN 基础 URL（默认使用 unpkg）

**示例：**

```typescript
import { getCDNWorkerConfig } from '@monaco-editor-wrapper/core';

getCDNWorkerConfig('https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0/min');
```

## 语言支持

### registerCustomLanguage()

注册自定义语言。

```typescript
function registerCustomLanguage(
  languageConfig: CustomLanguageConfig,
  tokensProvider?: CustomTokensProvider,
  completionProvider?: CustomCompletionProvider
): monaco.IDisposable
```

**参数：**
- `languageConfig`: 语言配置
- `tokensProvider`: 语法高亮提供者（可选）
- `completionProvider`: 代码补全提供者（可选）

**返回：** Disposable 对象，可调用 `.dispose()` 取消注册

**示例：**

```typescript
import { registerCustomLanguage } from '@monaco-editor-wrapper/core';

const disposable = registerCustomLanguage(
  {
    id: 'mylang',
    extensions: ['.my'],
    aliases: ['My Language'],
  },
  tokensProvider,
  completionProvider
);

// 取消注册
disposable.dispose();
```

### createSimpleTokensProvider()

创建简单的语法高亮提供者。

```typescript
function createSimpleTokensProvider(config: {
  keywords?: string[];
  operators?: string[];
  symbols?: string[];
}): CustomTokensProvider
```

**参数：**
- `config.keywords`: 关键字数组
- `config.operators`: 操作符数组
- `config.symbols`: 符号数组

**示例：**

```typescript
import { createSimpleTokensProvider } from '@monaco-editor-wrapper/core';

const provider = createSimpleTokensProvider({
  keywords: ['if', 'else', 'while', 'for'],
  operators: ['+', '-', '*', '/', '='],
  symbols: ['(', ')', '{', '}', '[', ']'],
});
```

### createKeywordCompletionProvider()

创建关键字补全提供者。

```typescript
function createKeywordCompletionProvider(
  keywords: string[]
): CustomCompletionProvider
```

**参数：**
- `keywords`: 关键字数组

**示例：**

```typescript
import { createKeywordCompletionProvider } from '@monaco-editor-wrapper/core';

const provider = createKeywordCompletionProvider([
  'SELECT', 'FROM', 'WHERE', 'JOIN'
]);
```

### registerSparkSQL()

注册 Apache Spark SQL 语言支持（内置）。

```typescript
function registerSparkSQL(): monaco.IDisposable
```

**返回：** Disposable 对象

**示例：**

```typescript
import { registerSparkSQL } from '@monaco-editor-wrapper/core';

registerSparkSQL();
```

## 类型定义

### EditorOptions

```typescript
interface EditorOptions extends monaco.editor.IStandaloneEditorConstructionOptions {
  value?: string;
  language?: string;
  theme?: string;
}
```

### CustomLanguageConfig

```typescript
interface CustomLanguageConfig {
  id: string;                  // 语言 ID（必需）
  extensions?: string[];       // 文件扩展名（如 ['.js', '.jsx']）
  aliases?: string[];          // 别名（如 ['JavaScript', 'js']）
  mimetypes?: string[];        // MIME 类型（如 ['text/javascript']）
}
```

### CustomTokensProvider

```typescript
type CustomTokensProvider = monaco.languages.IMonarchLanguage;
```

Monaco Monarch 语法定义，用于语法高亮。

### CustomCompletionProvider

```typescript
type CustomCompletionProvider = monaco.languages.CompletionItemProvider;
```

Monaco 补全提供者接口。

### WorkerConfig

```typescript
interface WorkerConfig {
  label: string;    // Worker 标签（如 'typescript', 'css', 'html'）
  path: string;     // Worker 文件路径
}
```

## 常量

### 默认 Worker 配置

```typescript
const DEFAULT_WORKERS: WorkerConfig[] = [
  { label: 'json', path: 'monaco-editor/esm/vs/language/json/json.worker' },
  { label: 'css', path: 'monaco-editor/esm/vs/language/css/css.worker' },
  { label: 'html', path: 'monaco-editor/esm/vs/language/html/html.worker' },
  { label: 'typescript', path: 'monaco-editor/esm/vs/language/typescript/ts.worker' },
  { label: 'javascript', path: 'monaco-editor/esm/vs/language/typescript/ts.worker' },
];
```

## 完整示例

### 基础使用

```typescript
import {
  EditorManager,
  setupWorkers,
  registerCustomLanguage,
  createSimpleTokensProvider,
} from '@monaco-editor-wrapper/core';

// 1. 初始化 Workers（应用启动时调用一次）
setupWorkers();

// 2. 注册自定义语言
registerCustomLanguage(
  { id: 'mydsl', extensions: ['.dsl'] },
  createSimpleTokensProvider({
    keywords: ['define', 'rule', 'when', 'then'],
  })
);

// 3. 创建编辑器
const container = document.getElementById('editor')!;
const manager = new EditorManager(container, {
  value: 'define rule "test"',
  language: 'mydsl',
  theme: 'vs-dark',
});

const editor = manager.create();

// 4. 操作编辑器
manager.setValue('new code');
console.log(manager.getValue());

// 5. 清理
manager.dispose();
```

### 高级示例：自定义语言 + 补全

```typescript
import * as monaco from 'monaco-editor';
import { registerCustomLanguage } from '@monaco-editor-wrapper/core';

// Monarch 语法定义
const tokensProvider: monaco.languages.IMonarchLanguage = {
  keywords: ['if', 'else', 'while', 'function'],
  operators: ['+', '-', '*', '/', '='],

  tokenizer: {
    root: [
      [/[a-zA-Z_]\w*/, {
        cases: {
          '@keywords': 'keyword',
          '@default': 'identifier',
        },
      }],
      [/[0-9]+/, 'number'],
      [/"([^"\\]|\\.)*$/, 'string.invalid'],
      [/"/, { token: 'string.quote', next: '@string' }],
    ],
    string: [
      [/[^\\"]+/, 'string'],
      [/"/, { token: 'string.quote', next: '@pop' }],
    ],
  },
};

// 自定义补全
const completionProvider: monaco.languages.CompletionItemProvider = {
  provideCompletionItems: (model, position) => {
    const suggestions: monaco.languages.CompletionItem[] = [
      {
        label: 'if',
        kind: monaco.languages.CompletionItemKind.Snippet,
        insertText: 'if (${1:condition}) {\n\t$0\n}',
        insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
        documentation: 'If statement',
      },
    ];

    return { suggestions };
  },
};

// 注册
registerCustomLanguage(
  { id: 'mylang', extensions: ['.my'] },
  tokensProvider,
  completionProvider
);
```

## 注意事项

1. **Worker 初始化**：`setupWorkers()` 应在应用启动时调用一次，在任何编辑器创建之前
2. **内存管理**：务必在组件卸载时调用 `dispose()` 方法
3. **语言注册**：自定义语言应在使用前注册，通常在应用初始化时完成
4. **性能优化**：避免频繁创建和销毁编辑器实例，考虑重用

## 参考资料

- [Monaco Editor 官方文档](https://microsoft.github.io/monaco-editor/)
- [Monaco Monarch 语法指南](https://microsoft.github.io/monaco-editor/monarch.html)
- [Monaco API 参考](https://microsoft.github.io/monaco-editor/api/index.html)
