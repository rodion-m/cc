n5B => {
  Object.defineProperty(n5B, "__esModule", {
    value: true
  });
  n5B.API_BACKWARDS_COMPATIBILITY_VERSION = n5B.makeGetter = n5B._global = n5B.GLOBAL_LOGS_API_KEY = undefined;
  var ng6 = i5B();
  n5B.GLOBAL_LOGS_API_KEY = Symbol.for("io.opentelemetry.js.api.logs");
  n5B._global = ng6._globalThis;
  function ag6(A, B, Q) {
    return Z => Z === A ? B : Q;
  }
  n5B.makeGetter = ag6;
  n5B.API_BACKWARDS_COMPATIBILITY_VERSION = 1;
}