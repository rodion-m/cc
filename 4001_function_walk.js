async walk(A = this.cwd, B = {}) {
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
    let I = [];
    if (!G || G(A)) {
      I.push(Q ? A : A.fullpath());
    }
    let W = new Set();
    let J = (F, V) => {
      W.add(F);
      F.readdirCB((K, H) => {
        if (K) {
          return V(K);
        }
        let z = H.length;
        if (!z) {
          return V();
        }
        let D = () => {
          if (--z === 0) {
            V();
          }
        };
        for (let C of H) {
          if (!G || G(C)) {
            I.push(Q ? C : C.fullpath());
          }
          if (Z && C.isSymbolicLink()) {
            C.realpath().then(w => w?.isUnknown() ? w.lstat() : w).then(w => w?.shouldWalk(W, Y) ? J(w, D) : D());
          } else if (C.shouldWalk(W, Y)) {
            J(C, D);
          } else {
            D();
          }
        }
      }, true);
    };
    let X = A;
    return new Promise((F, V) => {
      J(X, K => {
        if (K) {
          return V(K);
        }
        F(I);
      });
    });
  }