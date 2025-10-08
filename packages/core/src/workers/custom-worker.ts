/**
 * Example custom worker for Monaco Editor
 * This can be used as a template for creating custom language workers
 */

// Worker context type
const ctx: Worker = self as any;

// Listen for messages from the main thread
ctx.addEventListener('message', (event) => {
  const { id, method, params } = event.data;

  try {
    let result;

    switch (method) {
      case 'parse':
        result = parseCode(params.code);
        break;
      case 'validate':
        result = validateCode(params.code);
        break;
      case 'format':
        result = formatCode(params.code);
        break;
      default:
        throw new Error(`Unknown method: ${method}`);
    }

    // Send result back to main thread
    ctx.postMessage({
      id,
      result,
    });
  } catch (error) {
    // Send error back to main thread
    ctx.postMessage({
      id,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

function parseCode(code: string): any {
  // Implement custom parsing logic
  return {
    ast: null,
    tokens: [],
  };
}

function validateCode(code: string): any[] {
  // Implement custom validation logic
  const errors: any[] = [];
  return errors;
}

function formatCode(code: string): string {
  // Implement custom formatting logic
  return code;
}

export {};
