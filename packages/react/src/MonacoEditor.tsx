import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import { EditorManager, setupWorkers, monaco } from '@monaco-editor-wrapper/core';
import type { EditorOptions, WorkerConfig } from '@monaco-editor-wrapper/core';

export interface MonacoEditorProps {
  value?: string;
  language?: string;
  theme?: string;
  options?: EditorOptions;
  onChange?: (value: string) => void;
  onMount?: (editor: monaco.editor.IStandaloneCodeEditor) => void;
  workerConfig?: WorkerConfig[];
  width?: string | number;
  height?: string | number;
  className?: string;
}

export interface MonacoEditorRef {
  editor: monaco.editor.IStandaloneCodeEditor | null;
  getValue: () => string;
  setValue: (value: string) => void;
  focus: () => void;
  layout: () => void;
}

const MonacoEditor = forwardRef<MonacoEditorRef, MonacoEditorProps>((props, ref) => {
  const {
    value = '',
    language = 'html',
    theme = 'vs',
    options = {},
    onChange,
    onMount,
    workerConfig,
    width = '100%',
    height = '500px',
    className = '',
  } = props;

  const containerRef = useRef<HTMLDivElement>(null);
  const editorManagerRef = useRef<EditorManager | null>(null);
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);
  const isWorkersSetup = useRef(false);

  // Expose methods via ref
  useImperativeHandle(ref, () => ({
    get editor() {
      return editorRef.current;
    },
    getValue: () => {
      return editorManagerRef.current?.getValue() || '';
    },
    setValue: (newValue: string) => {
      editorManagerRef.current?.setValue(newValue);
    },
    focus: () => {
      editorManagerRef.current?.focus();
    },
    layout: () => {
      editorManagerRef.current?.layout();
    },
  }));

  // Setup workers once
  useEffect(() => {
    if (!isWorkersSetup.current) {
      setupWorkers(workerConfig);
      isWorkersSetup.current = true;
    }
  }, [workerConfig]);

  // Initialize editor
  useEffect(() => {
    if (!containerRef.current) return;

    const editorOptions: EditorOptions = {
      value,
      language,
      theme,
      ...options,
    };

    const manager = new EditorManager(containerRef.current, editorOptions);
    const editor = manager.create();

    editorManagerRef.current = manager;
    editorRef.current = editor;
  }, []); // Only run once on mount

  // Setup onChange listener and keep it in sync with the latest handler
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor || !onChange) {
      return;
    }

    const disposable = editor.onDidChangeModelContent(() => {
      onChange(editor.getValue());
    });

    return () => {
      disposable.dispose();
    };
  }, [onChange]);

  // Call onMount callback
  useEffect(() => {
    if (editorRef.current && onMount) {
      onMount(editorRef.current);
    }
  }, [onMount]);

  // Update value when prop changes
  useEffect(() => {
    if (editorRef.current) {
      const currentValue = editorRef.current.getValue();
      if (value !== currentValue) {
        editorRef.current.setValue(value);
      }
    }
  }, [value]);

  // Update language when prop changes
  useEffect(() => {
    if (editorManagerRef.current && language) {
      editorManagerRef.current.setLanguage(language);
    }
  }, [language]);

  // Update theme when prop changes
  useEffect(() => {
    if (theme) {
      monaco.editor.setTheme(theme);
    }
  }, [theme]);

  // Update options when prop changes
  useEffect(() => {
    if (editorRef.current && options) {
      editorRef.current.updateOptions(options);
    }
  }, [options]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      editorManagerRef.current?.dispose();
    };
  }, []);

  const containerStyle: React.CSSProperties = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
  };

  return <div ref={containerRef} className={className} style={containerStyle} />;
});

MonacoEditor.displayName = 'MonacoEditor';

export default MonacoEditor;
