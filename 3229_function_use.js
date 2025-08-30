use(A, B, Q) {
    this.handlers.push({
      fulfilled: A,
      rejected: B,
      synchronous: Q ? Q.synchronous : false,
      runWhen: Q ? Q.runWhen : null
    });
    return this.handlers.length - 1;
  }