class Kx0 {
  constructor() {
    this.handlers = [];
  }
  use(A, B, Q) {
    this.handlers.push({
      fulfilled: A,
      rejected: B,
      synchronous: Q ? Q.synchronous : false,
      runWhen: Q ? Q.runWhen : null
    });
    return this.handlers.length - 1;
  }
  eject(A) {
    if (this.handlers[A]) {
      this.handlers[A] = null;
    }
  }
  clear() {
    if (this.handlers) {
      this.handlers = [];
    }
  }
  forEach(A) {
    P0.forEach(this.handlers, function B(Q) {
      if (Q !== null) {
        A(Q);
      }
    });
  }
}