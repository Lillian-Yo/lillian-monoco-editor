/**
 * Client for communicating with custom workers
 */
export class WorkerClient {
  private worker: Worker;
  private messageId = 0;
  private pendingMessages = new Map<number, { resolve: Function; reject: Function }>();

  constructor(workerUrl: string | URL) {
    this.worker = new Worker(workerUrl, { type: 'module' });
    this.worker.addEventListener('message', this.handleMessage.bind(this));
    this.worker.addEventListener('error', this.handleError.bind(this));
  }

  private handleMessage(event: MessageEvent): void {
    const { id, result, error } = event.data;
    const pending = this.pendingMessages.get(id);

    if (pending) {
      this.pendingMessages.delete(id);
      if (error) {
        pending.reject(new Error(error));
      } else {
        pending.resolve(result);
      }
    }
  }

  private handleError(error: ErrorEvent): void {
    console.error('Worker error:', error);
  }

  /**
   * Send a message to the worker and wait for a response
   */
  async sendMessage(method: string, params: any = {}): Promise<any> {
    const id = this.messageId++;

    return new Promise((resolve, reject) => {
      this.pendingMessages.set(id, { resolve, reject });

      this.worker.postMessage({
        id,
        method,
        params,
      });
    });
  }

  /**
   * Terminate the worker
   */
  terminate(): void {
    this.worker.terminate();
    this.pendingMessages.clear();
  }
}
