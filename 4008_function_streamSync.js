streamSync(A = this.cwd, B = {}) {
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
    let W = new Set();
    if (!G || G(A)) {
      I.write(Q ? A : A.fullpath());
    }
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
        let H = K.readdirSync();
        for (let z of H) {
          if (!G || G(z)) {
            if (!I.write(Q ? z : z.fullpath())) {
              V = true;
            }
          }
        }
        X--;
        for (let z of H) {
          let D = z;
          if (z.isSymbolicLink()) {
            if (!Z || !(D = z.realpathSync())) {
              continue;
            }
            if (D.isUnknown()) {
              D.lstatSync();
            }
          }
          if (D.shouldWalk(W, Y)) {
            J.push(D);
          }
        }
      }
      if (V && !I.flowing) {
        I.once("drain", F);
      }
    };
    F();
    return I;
  }