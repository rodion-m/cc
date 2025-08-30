stream(A = this.cwd, B = {}) {
    if (typeof A === "string") {
      A = this.cwd.resolve(A);
    } else if (!(A instanceof cF)) {
      B = A;
      A = this.cwd;
    }
    let {
      withFileTypes: Q = true,
      follow: Z = false,
      filter: G,
      walkFilter: Y
    } = B;
    let I = new rf({
      objectMode: true
    });
    if (!G || G(A)) {
      I.write(Q ? A : A.fullpath());
    }
    let W = new Set();
    let J = [A];
    let X = 0;
    let F = () => {
      let V = false;
      while (!V) {
        let K = J.shift();
        if (!K) {
          if (X === 0) {
            I.end();
          }
          return;
        }
        X++;
        W.add(K);
        let H = (D, C, w = false) => {
          if (D) {
            return I.emit("error", D);
          }
          if (Z && !w) {
            let L = [];
            for (let N of C) {
              if (N.isSymbolicLink()) {
                L.push(N.realpath().then(T => T?.isUnknown() ? T.lstat() : T));
              }
            }
            if (L.length) {
              Promise.all(L).then(() => H(null, C, true));
              return;
            }
          }
          for (let L of C) {
            if (L && (!G || G(L))) {
              if (!I.write(Q ? L : L.fullpath())) {
                V = true;
              }
            }
          }
          X--;
          for (let L of C) {
            let N = L.realpathCached() || L;
            if (N.shouldWalk(W, Y)) {
              J.push(N);
            }
          }
          if (V && !I.flowing) {
            I.once("drain", F);
          } else if (!z) {
            F();
          }
        };
        let z = true;
        K.readdirCB(H, true);
        z = false;
      }
    };
    F();
    return I;
  }