vm0 => {
  Object.defineProperty(vm0, "__esModule", {
    value: true
  });
  var uHQ = EA();
  pY();
  iF1();
  vl();
  var mHQ = oF1();
  var o21;
  function xm0(A) {
    if (o21) {
      return o21.get(A);
    } else {
      return undefined;
    }
  }
  function dHQ(A) {
    let B = xm0(A);
    if (!B) {
      return;
    }
    let Q = {};
    for (let [, [Z, G]] of B) {
      if (!Q[Z]) {
        Q[Z] = [];
      }
      Q[Z].push(uHQ.dropUndefinedKeys(G));
    }
    return Q;
  }
  function cHQ(A, B, Q, Z, G, Y) {
    let I = mHQ.getActiveSpan();
    if (I) {
      let W = xm0(I) || new Map();
      let J = `${A}:${B}@${Z}`;
      let X = W.get(Y);
      if (X) {
        let [, F] = X;
        W.set(Y, [J, {
          min: Math.min(F.min, Q),
          max: Math.max(F.max, Q),
          count: F.count += 1,
          sum: F.sum += Q,
          tags: F.tags
        }]);
      } else {
        W.set(Y, [J, {
          min: Q,
          max: Q,
          count: 1,
          sum: Q,
          tags: G
        }]);
      }
      if (!o21) {
        o21 = new WeakMap();
      }
      o21.set(I, W);
    }
  }
  vm0.getMetricSummaryJsonForSpan = dHQ;
  vm0.updateMetricSummaryOnActiveSpan = cHQ;
}