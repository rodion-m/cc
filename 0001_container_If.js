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