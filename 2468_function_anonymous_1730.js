v4B => {
  Object.defineProperty(v4B, "__esModule", {
    value: true
  });
  v4B.NoopContextManager = undefined;
  var Jh6 = FG1();
  class x4B {
    active() {
      return Jh6.ROOT_CONTEXT;
    }
    with(A, B, Q, ...Z) {
      return B.call(Q, ...Z);
    }
    bind(A, B) {
      return B;
    }
    enable() {
      return this;
    }
    disable() {
      return this;
    }
  }
  v4B.NoopContextManager = x4B;
}