k5B => {
  Object.defineProperty(k5B, "__esModule", {
    value: true
  });
  k5B.NOOP_LOGGER = k5B.NoopLogger = undefined;
  class gU0 {
    emit(A) {}
  }
  k5B.NoopLogger = gU0;
  k5B.NOOP_LOGGER = new gU0();
}