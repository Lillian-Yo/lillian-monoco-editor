import type * as Monaco from 'monaco-editor';

export interface EditorOptions extends Monaco.editor.IStandaloneEditorConstructionOptions {}

export interface CustomLanguageConfig {
  id: string;
  extensions?: string[];
  aliases?: string[];
  mimetypes?: string[];
}

export interface CustomTokensProvider {
  tokenizer: {
    [key: string]: any[];
  };
}

export interface CustomCompletionProvider {
  provideCompletionItems: (
    model: Monaco.editor.ITextModel,
    position: Monaco.Position,
    context: Monaco.languages.CompletionContext,
    token: Monaco.CancellationToken
  ) => Monaco.languages.ProviderResult<Monaco.languages.CompletionList>;
}

export interface WorkerConfig {
  label: string;
  workerPath: string;
}
