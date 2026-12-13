type QueueItemType = {
  resolve: (value: unknown) => void;
  reject: (value: unknown) => void;
};

class PromiseQueue {
  private _queue: Array<QueueItemType> = [];

  append(resolver: QueueItemType) {
    this._queue.push(resolver);
  }

  resolveAll() {
    this._queue.forEach((item) => {
      item.resolve(null);
    });
    this._queue = [];
  }

  rejectFirst(err: Error) {
    this._queue[0]?.reject(err);
  }

  rejectAll() {
    this._queue.forEach((item) => {
      item.reject(null);
    });
    this._queue = [];
  }
}

export default PromiseQueue;
