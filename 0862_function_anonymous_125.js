bh0 => {
  Object.defineProperty(bh0, "__esModule", {
    value: true
  });
  var kh0 = zF1();
  var _h0 = 50;
  var jh0 = /\(error: (.*)\)/;
  var yh0 = /captureMessage|captureException/;
  function xh0(...A) {
    let B = A.sort((Q, Z) => Q[0] - Z[0]).map(Q => Q[1]);
    return (Q, Z = 0) => {
      let G = [];
      let Y = Q.split(`
`);
      for (let I = Z; I < Y.length; I++) {
        let W = Y[I];
        if (W.length > 1024) {
          continue;
        }
        let J = jh0.test(W) ? W.replace(jh0, "$1") : W;
        if (J.match(/\S*Error: /)) {
          continue;
        }
        for (let X of B) {
          let F = X(J);
          if (F) {
            G.push(F);
            break;
          }
        }
        if (G.length >= _h0) {
          break;
        }
      }
      return vh0(G);
    };
  }
  function k7Q(A) {
    if (Array.isArray(A)) {
      return xh0(...A);
    }
    return A;
  }
  function vh0(A) {
    if (!A.length) {
      return [];
    }
    let B = Array.from(A);
    if (/sentryWrapped/.test(B[B.length - 1].function || "")) {
      B.pop();
    }
    B.reverse();
    if (yh0.test(B[B.length - 1].function || "")) {
      B.pop();
      if (yh0.test(B[B.length - 1].function || "")) {
        B.pop();
      }
    }
    return B.slice(0, _h0).map(Q => ({
      ...Q,
      filename: Q.filename || B[B.length - 1].filename,
      function: Q.function || "?"
    }));
  }
  var sd1 = "<anonymous>";
  function _7Q(A) {
    try {
      if (!A || typeof A !== "function") {
        return sd1;
      }
      return A.name || sd1;
    } catch (B) {
      return sd1;
    }
  }
  function x7Q(A) {
    return [90, kh0.node(A)];
  }
  bh0.filenameIsInApp = kh0.filenameIsInApp;
  bh0.createStackParser = xh0;
  bh0.getFunctionName = _7Q;
  bh0.nodeStackLineParser = x7Q;
  bh0.stackParserFromStackParserOptions = k7Q;
  bh0.stripSentryFramesAndReverse = vh0;
}