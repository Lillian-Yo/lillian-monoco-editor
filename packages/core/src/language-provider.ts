import * as monaco from 'monaco-editor';
import type { CustomLanguageConfig, CustomTokensProvider, CustomCompletionProvider } from './types';

/**
 * Register a custom language with Monaco Editor
 */
export function registerCustomLanguage(
  languageConfig: CustomLanguageConfig,
  tokensProvider?: CustomTokensProvider,
  completionProvider?: CustomCompletionProvider
): void {
  // Register the language
  monaco.languages.register({
    id: languageConfig.id,
    extensions: languageConfig.extensions,
    aliases: languageConfig.aliases,
    mimetypes: languageConfig.mimetypes,
  });

  // Register tokens provider for syntax highlighting
  if (tokensProvider) {
    monaco.languages.setMonarchTokensProvider(languageConfig.id, tokensProvider);
  }

  // Register completion provider for code suggestions
  if (completionProvider) {
    monaco.languages.registerCompletionItemProvider(languageConfig.id, completionProvider);
  }
}

/**
 * Create a simple completion provider from keywords
 */
export function createKeywordCompletionProvider(
  keywords: string[],
  kind: monaco.languages.CompletionItemKind = monaco.languages.CompletionItemKind.Keyword
): CustomCompletionProvider {
  return {
    provideCompletionItems: (model, position) => {
      const word = model.getWordUntilPosition(position);
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };

      const suggestions = keywords.map((keyword) => ({
        label: keyword,
        kind,
        insertText: keyword,
        range,
      }));

      return { suggestions };
    },
  };
}

/**
 * Example: Create a simple tokens provider for syntax highlighting
 */
export function createSimpleTokensProvider(config: {
  keywords?: string[];
  operators?: string[];
  symbols?: string[];
}): CustomTokensProvider {
  return {
    tokenizer: {
      root: [
        // Keywords
        ...(config.keywords || []).map((keyword) => [
          new RegExp(`\\b${keyword}\\b`),
          'keyword',
        ]),

        // Operators
        ...(config.operators || []).map((op) => [
          new RegExp(op.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
          'operator',
        ]),

        // Strings
        [/"([^"\\]|\\.)*$/, 'string.invalid'],
        [/"/, 'string', '@string'],
        [/'([^'\\]|\\.)*$/, 'string.invalid'],
        [/'/, 'string', '@string_single'],

        // Numbers
        [/\d+/, 'number'],

        // Whitespace
        [/[ \t\r\n]+/, ''],

        // Comments
        [/\/\/.*$/, 'comment'],
        [/\/\*/, 'comment', '@comment'],
      ],

      string: [
        [/[^\\"]+/, 'string'],
        [/"/, 'string', '@pop'],
      ],

      string_single: [
        [/[^\\']+/, 'string'],
        [/'/, 'string', '@pop'],
      ],

      comment: [
        [/[^/*]+/, 'comment'],
        [/\*\//, 'comment', '@pop'],
        [/[/*]/, 'comment'],
      ],
    },
  };
}
