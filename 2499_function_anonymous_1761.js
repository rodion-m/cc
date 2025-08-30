x5B => {
  Object.defineProperty(x5B, "__esModule", {
    value: true
  });
  x5B.NOOP_LOGGER_PROVIDER = x5B.NoopLoggerProvider = undefined;
  var hg6 = u_1();
  class uU0 {
    getLogger(A, B, Q) {
      return new hg6.NoopLogger();
    }
  }
  x5B.NoopLoggerProvider = uU0;
  x5B.NOOP_LOGGER_PROVIDER = new uU0();
}