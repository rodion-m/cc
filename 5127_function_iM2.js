function iM2(A, B = 0, Q = {}) {
  if (typeof Q !== "object") {
    Q = {};
  }
  let {
    signal: Z,
    leading: G = false,
    trailing: Y = true,
    maxWait: I
  } = Q;
  let W = Array(2);
  if (G) {
    W[0] = "leading";
  }
  if (Y) {
    W[1] = "trailing";
  }
  let J = undefined;
  let X = null;
  let F = pM2(function (...H) {
    J = A.apply(this, H);
    X = null;
  }, B, {
    signal: Z,
    edges: W
  });
  let V = function (...H) {
    if (I != null) {
      if (X === null) {
        X = Date.now();
      } else if (Date.now() - X >= I) {
        J = A.apply(this, H);
        X = Date.now();
        F.cancel();
        F.schedule();
        return J;
      }
    }
    F.apply(this, H);
    return J;
  };
  let K = () => {
    F.flush();
    return J;
  };
  V.cancel = F.cancel;
  V.flush = K;
  return V;
}