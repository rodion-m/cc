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