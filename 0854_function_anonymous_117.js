Vh0 => {
  Object.defineProperty(Vh0, "__esModule", {
    value: true
  });
  function HF1(A) {
    if (A && A.Math == Math) {
      return A;
    } else {
      return undefined;
    }
  }
  var md1 = typeof globalThis == "object" && HF1(globalThis) || typeof window == "object" && HF1(window) || typeof self == "object" && HF1(self) || typeof global == "object" && HF1(global) || function () {
    return this;
  }() || {};
  function T8Q() {
    return md1;
  }
  function P8Q(A, B, Q) {
    let Z = Q || md1;
    let G = Z.__SENTRY__ = Z.__SENTRY__ || {};
    return G[A] ||= B();
  }
  Vh0.GLOBAL_OBJ = md1;
  Vh0.getGlobalObject = T8Q;
  Vh0.getGlobalSingleton = P8Q;
}