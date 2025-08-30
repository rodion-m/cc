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