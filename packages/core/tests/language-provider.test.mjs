import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';

const monaco = await import('monaco-editor');
const {
  registerCustomLanguage,
  createKeywordCompletionProvider,
} = await import('../dist/language-provider.js');

beforeEach(() => {
  monaco.__resetMonacoTestState();
});

describe('registerCustomLanguage', () => {
  it('registers language components when providers are supplied', () => {
    const languageConfig = {
      id: 'custom',
      extensions: ['.cstm'],
      aliases: ['Custom'],
      mimetypes: ['text/custom'],
    };

    const tokensProvider = { tokenizer: {} };
    const completionProvider = {};

    registerCustomLanguage(languageConfig, tokensProvider, completionProvider);

    const state = monaco.__getMonacoTestState();
    assert.equal(state.registerCalls.length, 1);
    assert.deepEqual(state.registerCalls[0][0], languageConfig);
    assert.deepEqual(state.setTokensCalls, [['custom', tokensProvider]]);
    assert.deepEqual(state.registerCompletionCalls, [['custom', completionProvider]]);
  });
});

describe('createKeywordCompletionProvider', () => {
  it('returns completion items for provided keywords', () => {
    const provider = createKeywordCompletionProvider(['SELECT', 'FROM']);
    const model = {
      getWordUntilPosition: ({ lineNumber, column }) => ({
        word: '',
        startColumn: column,
        endColumn: column,
      }),
    };

    const result = provider.provideCompletionItems(
      model,
      { lineNumber: 1, column: 3 },
      {},
      {},
    );

    assert.equal(result.suggestions.length, 2);
    assert.deepEqual(result.suggestions[0], {
      label: 'SELECT',
      kind: monaco.languages.CompletionItemKind.Keyword,
      insertText: 'SELECT',
      range: {
        startLineNumber: 1,
        endLineNumber: 1,
        startColumn: 3,
        endColumn: 3,
      },
    });
  });

  it('uses the provided completion item kind when supplied', () => {
    const provider = createKeywordCompletionProvider(
      ['sum'],
      monaco.languages.CompletionItemKind.Function,
    );

    const model = {
      getWordUntilPosition: () => ({
        word: 's',
        startColumn: 1,
        endColumn: 2,
      }),
    };

    const { suggestions } = provider.provideCompletionItems(
      model,
      { lineNumber: 2, column: 2 },
      {},
      {},
    );

    assert.equal(suggestions[0].kind, monaco.languages.CompletionItemKind.Function);
  });
});
