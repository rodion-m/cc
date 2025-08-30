_awaitWriteFinish(A, B, Q, Z) {
    let G = this.options.awaitWriteFinish;
    if (typeof G !== "object") {
      return;
    }
    let Y = G.pollInterval;
    let I;
    let W = A;
    if (this.options.cwd && !X6.isAbsolute(A)) {
      W = X6.join(this.options.cwd, A);
    }
    let J = new Date();
    let X = this._pendingWrites;
    function F(V) {
      lY9(W, (K, H) => {
        if (K || !X.has(A)) {
          if (K && K.code !== "ENOENT") {
            Z(K);
          }
          return;
        }
        let z = Number(new Date());
        if (V && H.size !== V.size) {
          X.get(A).lastChange = z;
        }
        let D = X.get(A);
        if (z - D.lastChange >= B) {
          X.delete(A);
          Z(undefined, H);
        } else {
          I = setTimeout(F, Y, H);
        }
      });
    }
    if (!X.has(A)) {
      X.set(A, {
        lastChange: J,
        cancelWait: () => {
          X.delete(A);
          clearTimeout(I);
          return Q;
        }
      });
      I = setTimeout(F, Y);
    }
  }