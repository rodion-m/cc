class UP0 {
  returned;
  queue = [];
  readResolve;
  readReject;
  isDone = false;
  hasError;
  started = false;
  constructor(A) {
    this.returned = A;
  }
  [Symbol.asyncIterator]() {
    if (this.started) {
      throw new Error("Stream can only be iterated once");
    }
    this.started = true;
    return this;
  }
  next() {
    if (this.queue.length > 0) {
      return Promise.resolve({
        done: false,
        value: this.queue.shift()
      });
    }
    if (this.isDone) {
      return Promise.resolve({
        done: true,
        value: undefined
      });
    }
    if (this.hasError) {
      return Promise.reject(this.hasError);
    }
    return new Promise((A, B) => {
      this.readResolve = A;
      this.readReject = B;
    });
  }
  enqueue(A) {
    if (this.readResolve) {
      let B = this.readResolve;
      this.readResolve = undefined;
      this.readReject = undefined;
      B({
        done: false,
        value: A
      });
    } else {
      this.queue.push(A);
    }
  }
  done() {
    this.isDone = true;
    if (this.readResolve) {
      let A = this.readResolve;
      this.readResolve = undefined;
      this.readReject = undefined;
      A({
        done: true,
        value: undefined
      });
    }
  }
  error(A) {
    this.hasError = A;
    if (this.readReject) {
      let B = this.readReject;
      this.readResolve = undefined;
      this.readReject = undefined;
      B(A);
    }
  }
  return() {
    this.isDone = true;
    if (this.returned) {
      this.returned();
    }
    return Promise.resolve({
      done: true,
      value: undefined
    });
  }
}