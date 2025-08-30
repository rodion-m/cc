V6B => {
  Object.defineProperty(V6B, "__esModule", {
    value: true
  });
  V6B.NoopTracerProvider = undefined;
  var gh6 = UU0();
  class F6B {
    getTracer(A, B, Q) {
      return new gh6.NoopTracer();
    }
  }
  V6B.NoopTracerProvider = F6B;
}