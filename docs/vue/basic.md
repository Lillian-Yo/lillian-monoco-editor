---
title: 基础使用
order: 1
group:
  title: Vue
  order: 3
---

# Vue3 基础使用

本文介绍如何在 Vue3 项目中使用 Monaco Editor。

## 安装

```bash
npm install @monaco-editor-wrapper/vue monaco-editor
```

## 基本示例

```vue
<template>
  <div style="height: 400px">
    <MonacoEditor
      v-model="code"
      language="javascript"
      theme="vs-dark"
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
  console.log('Hello, Monaco!');
}

hello();`);
</script>
```

## Props

### modelValue (v-model)

- 类型: `string`
- 默认值: `''`
- 描述: 编辑器内容（支持双向绑定）

```vue
<template>
  <MonacoEditor v-model="code" />
</template>

<script setup>
import { ref } from 'vue';
const code = ref('const x = 1;');
</script>
```

### language

- 类型: `string`
- 默认值: `'javascript'`
- 描述: 编辑器语言模式

```vue
<MonacoEditor language="typescript" />
```

支持的语言：`javascript`, `typescript`, `html`, `css`, `json`, `python`, `java`, `cpp`, `sql`, `markdown` 等

### theme

- 类型: `'vs' | 'vs-dark' | 'hc-black'`
- 默认值: `'vs'`
- 描述: 编辑器主题

```vue
<MonacoEditor theme="vs-dark" />
```

### options

- 类型: `monaco.editor.IStandaloneEditorConstructionOptions`
- 描述: Monaco 编辑器配置选项

```vue
<MonacoEditor
  :options="{
    readOnly: false,
    minimap: { enabled: false },
    fontSize: 14,
    lineNumbers: 'on',
    wordWrap: 'on',
    scrollBeyondLastLine: false,
  }"
/>
```

### width / height

- 类型: `string | number`
- 默认值: `'100%'` / `'500px'`
- 描述: 编辑器尺寸

```vue
<MonacoEditor width="800px" height="600px" />
```

### workerConfig

- 类型: `WorkerConfig[]`
- 描述: 自定义 Worker 配置

```vue
<MonacoEditor
  :workerConfig="[
    {
      label: 'typescript',
      path: '/custom/ts.worker.js',
    },
  ]"
/>
```

## Events

### update:modelValue

- 类型: `(value: string) => void`
- 描述: 内容变化事件（v-model 使用）

```vue
<template>
  <MonacoEditor
    v-model="code"
    @update:modelValue="handleChange"
  />
</template>

<script setup>
const handleChange = (value) => {
  console.log('Code changed:', value);
};
</script>
```

### mount

- 类型: `(editor: monaco.editor.IStandaloneCodeEditor) => void`
- 描述: 编辑器挂载完成事件

```vue
<template>
  <MonacoEditor @mount="handleMount" />
</template>

<script setup>
const handleMount = (editor) => {
  console.log('Editor mounted:', editor);
  editor.focus();
};
</script>
```

## 组件方法

使用 `ref` 访问组件实例和方法：

```vue
<template>
  <div>
    <button @click="handleFormat">格式化</button>
    <button @click="handleGetValue">获取内容</button>
    <MonacoEditor ref="editorRef" v-model="code" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { MonacoEditor } from '@monaco-editor-wrapper/vue';

const editorRef = ref();
const code = ref('const x = 1;');

const handleFormat = () => {
  editorRef.value?.editor
    ?.getAction('editor.action.formatDocument')
    ?.run();
};

const handleGetValue = () => {
  const value = editorRef.value?.getValue();
  console.log('Current value:', value);
};
</script>
```

### Exposed 方法

#### editor

- 类型: `monaco.editor.IStandaloneCodeEditor | null`
- 描述: Monaco 编辑器实例

```vue
<script setup>
const editorRef = ref();

onMounted(() => {
  editorRef.value?.editor?.focus();
});
</script>
```

#### getValue()

- 类型: `() => string | undefined`
- 描述: 获取编辑器当前内容

```vue
const value = editorRef.value?.getValue();
```

#### setValue(value: string)

- 类型: `(value: string) => void`
- 描述: 设置编辑器内容

```vue
editorRef.value?.setValue('new code');
```

#### focus()

- 类型: `() => void`
- 描述: 聚焦编辑器

```vue
editorRef.value?.focus();
```

#### layout()

- 类型: `() => void`
- 描述: 重新布局编辑器（容器大小改变时调用）

```vue
editorRef.value?.layout();
```

#### getEditor()

- 类型: `() => monaco.editor.IStandaloneCodeEditor | null`
- 描述: 获取 Monaco 编辑器实例（与 `editor` 相同）

```vue
const editor = editorRef.value?.getEditor();
```

## 常见用例

### 只读模式

```vue
<MonacoEditor
  v-model="code"
  :options="{ readOnly: true }"
/>
```

### 主题切换

```vue
<template>
  <div>
    <button @click="toggleTheme">切换主题</button>
    <MonacoEditor v-model="code" :theme="theme" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const code = ref('// code here');
const theme = ref<'vs' | 'vs-dark'>('vs');

const toggleTheme = () => {
  theme.value = theme.value === 'vs' ? 'vs-dark' : 'vs';
};
</script>
```

### 语言切换

```vue
<template>
  <div>
    <select v-model="language">
      <option value="javascript">JavaScript</option>
      <option value="typescript">TypeScript</option>
      <option value="python">Python</option>
      <option value="java">Java</option>
    </select>
    <MonacoEditor v-model="code" :language="language" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const code = ref('// code here');
const language = ref('javascript');
</script>
```

### 自动保存

```vue
<template>
  <div>
    <p>自动保存状态: {{ saveStatus }}</p>
    <MonacoEditor v-model="code" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const code = ref(localStorage.getItem('code') || '// Start coding...');
const saveStatus = ref('已保存');

watch(
  code,
  (newCode) => {
    saveStatus.value = '保存中...';
    setTimeout(() => {
      localStorage.setItem('code', newCode);
      saveStatus.value = '已保存';
    }, 1000);
  },
  { immediate: false }
);
</script>
```

### 响应式高度

```vue
<template>
  <div>
    <button @click="toggleHeight">切换高度</button>
    <MonacoEditor
      v-model="code"
      :height="height"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const code = ref('// code here');
const height = ref('400px');

const toggleHeight = () => {
  height.value = height.value === '400px' ? '600px' : '400px';
};
</script>
```

### 监听内容变化

```vue
<template>
  <div>
    <p>字符数: {{ charCount }}</p>
    <p>行数: {{ lineCount }}</p>
    <MonacoEditor
      v-model="code"
      @update:modelValue="handleChange"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const code = ref('');
const charCount = ref(0);
const lineCount = ref(0);

const handleChange = (value: string) => {
  charCount.value = value.length;
  lineCount.value = value.split('\n').length;
};
</script>
```

### 与表单集成

```vue
<template>
  <form @submit.prevent="handleSubmit">
    <div>
      <label>代码:</label>
      <MonacoEditor
        v-model="form.code"
        language="javascript"
        height="300px"
      />
    </div>
    <div>
      <label>描述:</label>
      <input v-model="form.description" />
    </div>
    <button type="submit">提交</button>
  </form>
</template>

<script setup lang="ts">
import { reactive } from 'vue';

const form = reactive({
  code: 'function example() {}',
  description: '',
});

const handleSubmit = () => {
  console.log('Form data:', form);
  // 发送到服务器
};
</script>
```

## Composition API

### 自定义 Hook

创建可复用的编辑器逻辑：

```typescript
// useMonacoEditor.ts
import { ref, onMounted } from 'vue';
import type * as monaco from 'monaco-editor';

export function useMonacoEditor() {
  const editorRef = ref();
  const code = ref('');

  const format = () => {
    editorRef.value?.editor
      ?.getAction('editor.action.formatDocument')
      ?.run();
  };

  const insertText = (text: string) => {
    const editor = editorRef.value?.editor;
    if (!editor) return;

    const selection = editor.getSelection();
    editor.executeEdits('', [
      {
        range: selection!,
        text,
      },
    ]);
  };

  const handleMount = (editor: monaco.editor.IStandaloneCodeEditor) => {
    // 添加自定义快捷键
    editor.addCommand(
      monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS,
      () => {
        console.log('Save triggered');
      }
    );
  };

  return {
    editorRef,
    code,
    format,
    insertText,
    handleMount,
  };
}
```

使用：

```html
<template>
  <div>
    <button @click="format">格式化</button>
    <button @click="insertText('// TODO: ')">插入 TODO</button>
    <MonacoEditor
      ref="editorRef"
      v-model="code"
      @mount="handleMount"
    />
  </div>
</template>

<script setup>
// 导入你创建的 composable
import { useMonacoEditor } from './useMonacoEditor';

const { editorRef, code, format, insertText, handleMount } = useMonacoEditor();
</script>
```

## TypeScript 支持

完整的类型定义：

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { MonacoEditor } from '@monaco-editor-wrapper/vue';
import type * as monaco from 'monaco-editor';

// 编辑器 ref 类型
const editorRef = ref<InstanceType<typeof MonacoEditor>>();

// 编辑器选项类型
const options: monaco.editor.IStandaloneEditorConstructionOptions = {
  readOnly: false,
  minimap: { enabled: false },
};

// 挂载回调类型
const handleMount = (editor: monaco.editor.IStandaloneCodeEditor) => {
  editor.focus();
};
</script>
```

## 下一步

- 查看 [高级用法](/vue/advanced) 了解更多功能
- 学习 [自定义语言](/guide/custom-language) 注册
- 阅读 [API 文档](/api/vue) 了解完整 API
