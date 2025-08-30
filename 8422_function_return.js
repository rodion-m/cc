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