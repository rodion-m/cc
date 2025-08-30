En0 => {
  Object.defineProperty(En0, "__esModule", {
    value: true
  });
  function STQ(A, B, Q) {
    let Z = 0;
    let G = 5;
    let Y = 0;
    setInterval(() => {
      if (Y === 0) {
        if (Z > A) {
          G *= 2;
          Q(G);
          if (G > 86400) {
            G = 86400;
          }
          Y = G;
        }
      } else {
        Y -= 1;
        if (Y === 0) {
          B();
        }
      }
      Z = 0;
    }, 1000).unref();
    return () => {
      Z += 1;
    };
  }
  function Cp1(A) {
    return A !== undefined && (A.length === 0 || A === "?" || A === "<anonymous>");
  }
  function jTQ(A, B) {
    return A === B || Cp1(A) && Cp1(B);
  }
  function Un0(A) {
    if (A === undefined) {
      return;
    }
    return A.slice(-10).reduce((B, Q) => `${B},${Q.function},${Q.lineno},${Q.colno}`, "");
  }
  function yTQ(A, B) {
    if (B === undefined) {
      return;
    }
    return Un0(A(B, 1));
  }
  En0.createRateLimiter = STQ;
  En0.functionNamesMatch = jTQ;
  En0.hashFrames = Un0;
  En0.hashFromStack = yTQ;
  En0.isAnonymous = Cp1;
}