---
title: 自定义语言
order: 2
group:
  title: 指南
---

# 自定义语言支持

Monaco Editor Wrapper 提供了简单的 API 来注册自定义语言，支持语法高亮和智能代码补全。

## 基础用法

使用 `registerCustomLanguage` 函数注册一个新语言：

```typescript
import { registerCustomLanguage, createSimpleTokensProvider } from '@monaco-editor-wrapper/react';
// 或 '@monaco-editor-wrapper/vue'

// 定义语言配置
const languageConfig = {
  id: 'my-language',
  extensions: ['.my'],
  aliases: ['My Language'],
};

// 创建语法高亮规则
const tokensProvider = createSimpleTokensProvider({
  keywords: ['if', 'else', 'while', 'for', 'function'],
  operators: ['+', '-', '*', '/', '=', '==', '!='],
});

// 注册语言
registerCustomLanguage(languageConfig, tokensProvider);
```

## 完整示例

### 注册一个简单的 DSL

```typescript
import {
  registerCustomLanguage,
  createSimpleTokensProvider,
  createKeywordCompletionProvider
} from '@monaco-editor-wrapper/react';

// 1. 定义语言配置
const myDSLConfig = {
  id: 'mydsl',
  extensions: ['.dsl'],
  aliases: ['MyDSL', 'mydsl'],
  mimetypes: ['text/x-mydsl'],
};

// 2. 定义关键字和操作符
const keywords = [
  'define', 'rule', 'when', 'then', 'end',
  'if', 'else', 'and', 'or', 'not',
  'true', 'false', 'null',
];

const operators = [
  '=', '==', '!=', '<', '>', '<=', '>=',
  '+', '-', '*', '/', '%',
  '&&', '||', '!',
];

// 3. 创建语法高亮提供者
const tokensProvider = createSimpleTokensProvider({
  keywords,
  operators,
  symbols: ['(', ')', '{', '}', '[', ']', ',', ';', ':'],
});

// 4. 创建代码补全提供者
const completionProvider = createKeywordCompletionProvider(keywords);

// 5. 注册语言
registerCustomLanguage(myDSLConfig, tokensProvider, completionProvider);
```

### 在编辑器中使用

```tsx
// React
<MonacoEditor
  value={`define rule "example"
  when
    condition == true
  then
    action()
  end`}
  language="mydsl"
  theme="vs-dark"
/>
```

```vue
<!-- Vue -->
<MonacoEditor
  v-model="code"
  language="mydsl"
  theme="vs-dark"
/>
```

## 高级：Monarch 语法定义

如果需要更复杂的语法高亮，可以直接使用 Monaco 的 Monarch 语法定义：

```typescript
import * as monaco from 'monaco-editor';
import { registerCustomLanguage } from '@monaco-editor-wrapper/react';

const advancedTokensProvider: monaco.languages.IMonarchLanguage = {
  defaultToken: '',
  tokenPostfix: '.mydsl',

  keywords: ['if', 'else', 'while', 'for', 'function', 'return'],
  operators: ['+', '-', '*', '/', '=', '==', '!=', '<', '>'],
  symbols: /[=><!~?:&|+\-*\/\^%]+/,

  // 转义字符
  escapes: /\\(?:[abfnrtv\\"']|x[0-9A-Fa-f]{1,4}|u[0-9A-Fa-f]{4}|U[0-9A-Fa-f]{8})/,

  tokenizer: {
    root: [
      // 标识符和关键字
      [/[a-zA-Z_]\w*/, {
        cases: {
          '@keywords': 'keyword',
          '@default': 'identifier'
        }
      }],

      // 空白
      { include: '@whitespace' },

      // 分隔符和操作符
      [/[{}()\[\]]/, '@brackets'],
      [/[<>](?!@symbols)/, '@brackets'],
      [/@symbols/, {
        cases: {
          '@operators': 'operator',
          '@default': ''
        }
      }],

      // 数字
      [/\d*\.\d+([eE][\-+]?\d+)?/, 'number.float'],
      [/0[xX][0-9a-fA-F]+/, 'number.hex'],
      [/\d+/, 'number'],

      // 字符串
      [/"([^"\\]|\\.)*$/, 'string.invalid'],
      [/"/, { token: 'string.quote', bracket: '@open', next: '@string' }],
    ],

    string: [
      [/[^\\"]+/, 'string'],
      [/@escapes/, 'string.escape'],
      [/\\./, 'string.escape.invalid'],
      [/"/, { token: 'string.quote', bracket: '@close', next: '@pop' }],
    ],

    whitespace: [
      [/[ \t\r\n]+/, 'white'],
      [/\/\*/, 'comment', '@comment'],
      [/\/\/.*$/, 'comment'],
    ],

    comment: [
      [/[^\/*]+/, 'comment'],
      [/\/\*/, 'comment', '@push'],
      [/\*\//, 'comment', '@pop'],
      [/[\/*]/, 'comment'],
    ],
  },
};

registerCustomLanguage(
  {
    id: 'advanced-dsl',
    extensions: ['.adsl'],
  },
  advancedTokensProvider
);
```

## 高级：自定义补全提供者

创建更智能的代码补全：

```typescript
import * as monaco from 'monaco-editor';

const customCompletionProvider: monaco.languages.CompletionItemProvider = {
  provideCompletionItems: (model, position) => {
    const word = model.getWordUntilPosition(position);
    const range = {
      startLineNumber: position.lineNumber,
      endLineNumber: position.lineNumber,
      startColumn: word.startColumn,
      endColumn: word.endColumn,
    };

    const suggestions: monaco.languages.CompletionItem[] = [
      {
        label: 'if',
        kind: monaco.languages.CompletionItemKind.Keyword,
        insertText: 'if (${1:condition}) {\n\t$0\n}',
        insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
        documentation: 'If statement',
        range,
      },
      {
        label: 'function',
        kind: monaco.languages.CompletionItemKind.Snippet,
        insertText: 'function ${1:name}(${2:params}) {\n\t$0\n}',
        insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
        documentation: 'Function declaration',
        range,
      },
      {
        label: 'console.log',
        kind: monaco.languages.CompletionItemKind.Function,
        insertText: 'console.log(${1:value});',
        insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
        documentation: 'Log to console',
        range,
      },
    ];

    return { suggestions };
  },
};

registerCustomLanguage(
  { id: 'mydsl', extensions: ['.dsl'] },
  tokensProvider,
  customCompletionProvider
);
```

## 内置示例：Spark SQL

本库已经内置了完整的 Apache Spark SQL 语言支持，你可以参考它的实现：

```typescript
import { registerSparkSQL } from '@monaco-editor-wrapper/react';

// 直接注册 Spark SQL
registerSparkSQL();

// 在编辑器中使用
<MonacoEditor
  language="spark-sql"
  value="SELECT * FROM users WHERE age > 18"
/>
```

查看源代码：`packages/core/src/languages/spark-sql.ts`

## API 参考

### registerCustomLanguage

注册一个自定义语言。

```typescript
function registerCustomLanguage(
  languageConfig: CustomLanguageConfig,
  tokensProvider?: CustomTokensProvider,
  completionProvider?: CustomCompletionProvider
): monaco.IDisposable;
```

**参数：**

- `languageConfig`: 语言配置
  - `id`: 语言 ID（必需）
  - `extensions`: 文件扩展名数组
  - `aliases`: 语言别名数组
  - `mimetypes`: MIME 类型数组

- `tokensProvider`: 语法高亮提供者（可选）
  - 使用 `createSimpleTokensProvider()` 快速创建
  - 或提供完整的 Monarch 语法定义

- `completionProvider`: 代码补全提供者（可选）
  - 使用 `createKeywordCompletionProvider()` 快速创建
  - 或提供自定义的补全逻辑

**返回值：**
- `monaco.IDisposable` - 调用 `.dispose()` 可以取消注册

### createSimpleTokensProvider

创建一个简单的语法高亮提供者。

```typescript
function createSimpleTokensProvider(config: {
  keywords?: string[];
  operators?: string[];
  symbols?: string[];
}): CustomTokensProvider;
```

### createKeywordCompletionProvider

创建一个关键字补全提供者。

```typescript
function createKeywordCompletionProvider(
  keywords: string[]
): CustomCompletionProvider;
```

## 最佳实践

1. **在应用启动时注册语言** - 在编辑器组件挂载前完成注册
2. **避免重复注册** - 同一语言只注册一次
3. **使用大写关键字** - 提高语法高亮的可读性
4. **提供完整的补全** - 包括关键字、函数、代码片段
5. **测试边界情况** - 确保字符串、注释、嵌套结构正确高亮

## 故障排除

### 语法高亮不生效

1. 检查语言是否已注册
2. 确认编辑器的 `language` 属性与注册的 ID 一致
3. 查看浏览器控制台是否有错误

### 代码补全不显示

1. 确认传入了 `completionProvider`
2. 检查补全项的 `range` 是否正确
3. 尝试按 `Ctrl+Space` 手动触发补全

### 性能问题

1. 避免在 tokenizer 中使用复杂的正则表达式
2. 限制补全建议的数量（< 100 项）
3. 使用 `triggerCharacters` 优化补全触发时机
