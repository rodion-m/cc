walkSync(A = this.cwd, B = {}) {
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
    let W = new Set([A]);
    for (let J of W) {
      let X = J.readdirSync();
      for (let F of X) {
        if (!G || G(F)) {
          I.push(Q ? F : F.fullpath());
        }
        let V = F;
        if (F.isSymbolicLink()) {
          if (!Z || !(V = F.realpathSync())) {
            continue;
          }
          if (V.isUnknown()) {
            V.lstatSync();
          }
        }
        if (V.shouldWalk(W, Y)) {
          W.add(V);
        }
      }
    }
    return I;
  }