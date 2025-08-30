wv0 => {
  Object.defineProperty(wv0, "__esModule", {
    value: true
  });
  wv0.Log = wv0.LogLevel = undefined;
  var R9Q = " DEBUG ";
  var T9Q = "  INFO ";
  var P9Q = "  WARN ";
  var S9Q = " ERROR ";
  function xX1(A) {
    A.unshift("[Statsig]");
    return A;
  }
  wv0.LogLevel = {
    None: 0,
    Error: 1,
    Warn: 2,
    Info: 3,
    Debug: 4
  };
  class If {
    static info(...A) {
      if (If.level >= wv0.LogLevel.Info) {
        console.info(T9Q, ...xX1(A));
      }
    }
    static debug(...A) {
      if (If.level >= wv0.LogLevel.Debug) {
        console.debug(R9Q, ...xX1(A));
      }
    }
    static warn(...A) {
      if (If.level >= wv0.LogLevel.Warn) {
        console.warn(P9Q, ...xX1(A));
      }
    }
    static error(...A) {
      if (If.level >= wv0.LogLevel.Error) {
        console.error(S9Q, ...xX1(A));
      }
    }
  }
  wv0.Log = If;
  If.level = wv0.LogLevel.Warn;
}