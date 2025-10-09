const registerCalls = [];
const setTokensCalls = [];
const registerCompletionCalls = [];

export const languages = {
  CompletionItemKind: {
    Keyword: 17,
    Function: 25,
  },
  register: (...args) => {
    registerCalls.push(args);
  },
  setMonarchTokensProvider: (...args) => {
    setTokensCalls.push(args);
  },
  registerCompletionItemProvider: (...args) => {
    registerCompletionCalls.push(args);
  },
};

export function __getMonacoTestState() {
  return {
    registerCalls: [...registerCalls],
    setTokensCalls: [...setTokensCalls],
    registerCompletionCalls: [...registerCompletionCalls],
  };
}

export function __resetMonacoTestState() {
  registerCalls.length = 0;
  setTokensCalls.length = 0;
  registerCompletionCalls.length = 0;
}
