import * as monaco from 'monaco-editor';
import type { EditorOptions } from './types';

/**
 * Core editor management functionality
 */
export class EditorManager {
  private editor: monaco.editor.IStandaloneCodeEditor | null = null;

  constructor(
    private container: HTMLElement,
    private options: EditorOptions = {}
  ) {}

  /**
   * Create and initialize the editor
   */
  create(): monaco.editor.IStandaloneCodeEditor {
    const defaultOptions: monaco.editor.IStandaloneEditorConstructionOptions = {
      value: '',
      language: 'javascript',
      theme: 'vs-dark',
      automaticLayout: true,
      minimap: { enabled: true },
      scrollBeyondLastLine: false,
      fontSize: 14,
      tabSize: 2,
      ...this.options,
    };

    this.editor = monaco.editor.create(this.container, defaultOptions);
    return this.editor;
  }

  /**
   * Get the editor instance
   */
  getEditor(): monaco.editor.IStandaloneCodeEditor | null {
    return this.editor;
  }

  /**
   * Get the current value
   */
  getValue(): string {
    return this.editor?.getValue() || '';
  }

  /**
   * Set the value
   */
  setValue(value: string): void {
    this.editor?.setValue(value);
  }

  /**
   * Update editor options
   */
  updateOptions(options: monaco.editor.IEditorOptions): void {
    this.editor?.updateOptions(options);
  }

  /**
   * Set the language
   */
  setLanguage(language: string): void {
    const model = this.editor?.getModel();
    if (model) {
      monaco.editor.setModelLanguage(model, language);
    }
  }

  /**
   * Set the theme
   */
  setTheme(theme: string): void {
    monaco.editor.setTheme(theme);
  }

  /**
   * Dispose the editor
   */
  dispose(): void {
    this.editor?.dispose();
    this.editor = null;
  }

  /**
   * Layout the editor
   */
  layout(): void {
    this.editor?.layout();
  }

  /**
   * Focus the editor
   */
  focus(): void {
    this.editor?.focus();
  }
}
