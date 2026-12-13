import PromiseQueue from './PromiseQueue.ts';

class PromiseLock<T extends (...args: any) => any> {
  private isLocked = false;

  private promiseQueue = new PromiseQueue();

  private result!: ReturnType<T>;

  constructor(private operation: T) {}

  async operate(...args: Parameters<T>) {
    try {
      if (!this.isLocked) {
        this.isLocked = true;
        const operationFunction = this.operation(...args);
        if (operationFunction.then) {
          operationFunction
            .then((res: any) => {
              this.result = res;
              this.promiseQueue.resolveAll();
              this.isLocked = false;
            })
            .catch(() => {
              this.promiseQueue.rejectAll();
              this.isLocked = false;
            });
        } else {
          this.result = operationFunction();
          this.promiseQueue.resolveAll();
          this.isLocked = false;
        }
      }
      await new Promise((resolve, reject) => {
        this.promiseQueue.append({
          resolve,
          reject,
        });
      });
      return this.result;
    } catch (e) {
      this.promiseQueue.rejectAll();
      this.isLocked = false;
      throw new Error((e as Error)?.message);
    }
  }
}

export default PromiseLock;
