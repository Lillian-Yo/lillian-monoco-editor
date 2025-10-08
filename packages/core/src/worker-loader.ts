import * as monaco from 'monaco-editor';
import type { WorkerConfig } from './types';

/**
 * Configure Monaco Editor to use Web Workers for performance optimization
 */
export function setupWorkers(customWorkers?: WorkerConfig[]): void {
  // @ts-ignore
  self.MonacoEnvironment = {
    getWorker(_: any, label: string) {
      // Check custom workers first
      if (customWorkers) {
        const customWorker = customWorkers.find((w) => w.label === label);
        if (customWorker) {
          return new Worker(customWorker.workerPath, { type: 'module' });
        }
      }

      // Default Monaco workers
      const workerMap: Record<string, string> = {
        json: 'monaco-editor/esm/vs/language/json/json.worker',
        css: 'monaco-editor/esm/vs/language/css/css.worker',
        scss: 'monaco-editor/esm/vs/language/css/css.worker',
        less: 'monaco-editor/esm/vs/language/css/css.worker',
        html: 'monaco-editor/esm/vs/language/html/html.worker',
        typescript: 'monaco-editor/esm/vs/language/typescript/ts.worker',
        javascript: 'monaco-editor/esm/vs/language/typescript/ts.worker',
      };

      const workerPath = workerMap[label];

      if (workerPath) {
        return new Worker(new URL(workerPath, import.meta.url), { type: 'module' });
      }

      // Default editor worker
      return new Worker(
        new URL('monaco-editor/esm/vs/editor/editor.worker', import.meta.url),
        { type: 'module' }
      );
    },
  };
}

/**
 * Get CDN-based worker configuration for production use
 */
export function getCDNWorkerConfig(cdnUrl: string = 'https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0'): void {
  // @ts-ignore
  self.MonacoEnvironment = {
    getWorkerUrl: function (moduleId: string, label: string) {
      if (label === 'json') {
        return `${cdnUrl}/esm/vs/language/json/json.worker.js`;
      }
      if (label === 'css' || label === 'scss' || label === 'less') {
        return `${cdnUrl}/esm/vs/language/css/css.worker.js`;
      }
      if (label === 'html' || label === 'handlebars' || label === 'razor') {
        return `${cdnUrl}/esm/vs/language/html/html.worker.js`;
      }
      if (label === 'typescript' || label === 'javascript') {
        return `${cdnUrl}/esm/vs/language/typescript/ts.worker.js`;
      }
      return `${cdnUrl}/esm/vs/editor/editor.worker.js`;
    }
  };
}
