const stubUrl = new URL('./monaco-editor-stub.mjs', import.meta.url).href;

export async function resolve(specifier, context, defaultResolve) {
  if (specifier === 'monaco-editor') {
    return {
      shortCircuit: true,
      url: stubUrl,
    };
  }

  return defaultResolve(specifier, context, defaultResolve);
}
