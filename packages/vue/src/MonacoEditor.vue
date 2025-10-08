<template>
  <div ref="containerRef" :class="className" :style="containerStyle"></div>
</template>

<script setup lang="ts">
import {
  ref,
  onMounted,
  onBeforeUnmount,
  watch,
  computed,
  type PropType,
  type CSSProperties,
} from 'vue';
import { EditorManager, setupWorkers, monaco } from '@monaco-editor-wrapper/core';
import type { EditorOptions, WorkerConfig } from '@monaco-editor-wrapper/core';

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  language: {
    type: String,
    default: 'html',
  },
  theme: {
    type: String,
    default: 'vs',
  },
  options: {
    type: Object as PropType<EditorOptions>,
    default: () => ({}),
  },
  workerConfig: {
    type: Array as PropType<WorkerConfig[]>,
    default: undefined,
  },
  width: {
    type: [String, Number],
    default: '100%',
  },
  height: {
    type: [String, Number],
    default: '500px',
  },
  className: {
    type: String,
    default: '',
  },
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  mount: [editor: monaco.editor.IStandaloneCodeEditor];
}>();

const containerRef = ref<HTMLDivElement>();
const editorManager = ref<EditorManager | null>(null);
const editor = ref<monaco.editor.IStandaloneCodeEditor | null>(null);
const isWorkersSetup = ref(false);

const containerStyle = computed<CSSProperties>(() => ({
  width: typeof props.width === 'number' ? `${props.width}px` : props.width,
  height: typeof props.height === 'number' ? `${props.height}px` : props.height,
}));

// Setup workers
const initWorkers = () => {
  if (!isWorkersSetup.value) {
    setupWorkers(props.workerConfig);
    isWorkersSetup.value = true;
  }
};

// Initialize editor
const initEditor = () => {
  if (!containerRef.value) return;

  const editorOptions: EditorOptions = {
    value: props.modelValue,
    language: props.language,
    theme: props.theme,
    ...props.options,
  };

  const manager = new EditorManager(containerRef.value, editorOptions);
  const editorInstance = manager.create();

  editorManager.value = manager;
  editor.value = editorInstance;

  // Setup onChange listener
  editorInstance.onDidChangeModelContent(() => {
    emit('update:modelValue', editorInstance.getValue());
  });

  // Emit mount event
  emit('mount', editorInstance);
};

// Watch for value changes
watch(
  () => props.modelValue,
  (newValue) => {
    if (editor.value) {
      const currentValue = editor.value.getValue();
      if (newValue !== currentValue) {
        editor.value.setValue(newValue);
      }
    }
  }
);

// Watch for language changes
watch(
  () => props.language,
  (newLanguage) => {
    if (editorManager.value && newLanguage) {
      editorManager.value.setLanguage(newLanguage);
    }
  }
);

// Watch for theme changes
watch(
  () => props.theme,
  (newTheme) => {
    if (newTheme) {
      monaco.editor.setTheme(newTheme);
    }
  }
);

// Watch for options changes
watch(
  () => props.options,
  (newOptions) => {
    if (editor.value && newOptions) {
      editor.value.updateOptions(newOptions);
    }
  },
  { deep: true }
);

// Public methods
const getValue = (): string => {
  return editorManager.value?.getValue() || '';
};

const setValue = (value: string): void => {
  editorManager.value?.setValue(value);
};

const focus = (): void => {
  editorManager.value?.focus();
};

const layout = (): void => {
  editorManager.value?.layout();
};

const getEditor = (): monaco.editor.IStandaloneCodeEditor | null => {
  return editor.value;
};

// Expose public methods
defineExpose({
  editor: editor.value,
  getValue,
  setValue,
  focus,
  layout,
  getEditor,
});

onMounted(() => {
  initWorkers();
  initEditor();
});

onBeforeUnmount(() => {
  editorManager.value?.dispose();
});
</script>
