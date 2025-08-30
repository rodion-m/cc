function y4(A, B) {
  if (A === "policySettings" || A === "flagSettings") {
    return {
      error: null
    };
  }
  let Q = kR(A);
  if (!Q) {
    return {
      error: null
    };
  }
  try {
    let Z = WVA(Q);
    if (!M1().existsSync(Z)) {
      M1().mkdirSync(Z);
    }
    let G = $G(A);
    if (!G && M1().existsSync(Q)) {
      let I = sF(Q);
      let W = S3(I);
      if (W === null) {
        return {
          error: new Error(`Invalid JSON syntax in settings file at ${Q}`)
        };
      }
      if (W && typeof W === "object") {
        G = W;
        x1(`Using raw settings from ${Q} due to validation failure`);
      }
    }
    let Y = eJ1(G || {}, B, (I, W, J, X) => {
      if (W === undefined && X && typeof J === "string") {
        delete X[J];
        return;
      }
      if (Array.isArray(W)) {
        return W;
      }
      return;
    });
    li.markInternalWrite(A);
    NN(Q, JSON.stringify(Y, null, 2));
    G91();
    if (A === "localSettings") {
      aQ1(Z91("localSettings"), KQ());
    }
  } catch (Z) {
    let G = new Error(`Failed to read raw settings from ${Q}: ${Z}`);
    w1(G);
    return {
      error: G
    };
  }
  return {
    error: null
  };
}