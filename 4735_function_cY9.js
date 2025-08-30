(A, B, Q, Z) => {
  let {
    listener: G,
    rawEmitter: Y
  } = Z;
  let I = Fo1.get(B);
  let W = I && I.options;
  if (W && (W.persistent < Q.persistent || W.interval > Q.interval)) {
    mFA(B);
    I = undefined;
  }
  if (I) {
    oQ1(I, Hh, G);
    oQ1(I, di, Y);
  } else {
    I = {
      listeners: G,
      rawEmitters: Y,
      options: Q,
      watcher: TY9(B, Q, (J, X) => {
        Vo1(I.rawEmitters, V => {
          V(P$.CHANGE, B, {
            curr: J,
            prev: X
          });
        });
        let F = J.mtimeMs;
        if (J.size !== X.size || F > X.mtimeMs || F === 0) {
          Vo1(I.listeners, V => V(A, J));
        }
      })
    };
    Fo1.set(B, I);
  }
  return () => {
    tQ1(I, Hh, G);
    tQ1(I, di, Y);
    if (iFA(I.listeners)) {
      Fo1.delete(B);
      mFA(B);
      I.options = I.watcher = undefined;
      Object.freeze(I);
    }
  };
}