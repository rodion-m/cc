(A, B, Q, Z) => {
  let {
    listener: G,
    errHandler: Y,
    rawEmitter: I
  } = Z;
  let W = hz1.get(B);
  let J;
  if (!Q.persistent) {
    J = dFA(A, Q, G, Y, I);
    if (!J) {
      return;
    }
    return J.close.bind(J);
  }
  if (W) {
    oQ1(W, Hh, G);
    oQ1(W, fz1, Y);
    oQ1(W, di, I);
  } else {
    J = dFA(A, Q, gz1.bind(null, B, Hh), Y, gz1.bind(null, B, di));
    if (!J) {
      return;
    }
    J.on(P$.ERROR, async X => {
      let F = gz1.bind(null, B, fz1);
      if (W) {
        W.watcherUnusable = true;
      }
      if (Ho1 && X.code === "EPERM") {
        try {
          await (await SY9(A, "r")).close();
          F(X);
        } catch (V) {}
      } else {
        F(X);
      }
    });
    W = {
      listeners: G,
      errHandlers: Y,
      rawEmitters: I,
      watcher: J
    };
    hz1.set(B, W);
  }
  return () => {
    tQ1(W, Hh, G);
    tQ1(W, fz1, Y);
    tQ1(W, di, I);
    if (iFA(W.listeners)) {
      W.watcher.close();
      hz1.delete(B);
      hY9.forEach(mY9(W));
      W.watcher = undefined;
      Object.freeze(W);
    }
  };
}