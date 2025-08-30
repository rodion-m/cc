*iterateSync(A = this.cwd, B = {}) {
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
    if (!G || G(A)) {
      yield Q ? A : A.fullpath();
    }
    let I = new Set([A]);
    for (let W of I) {
      let J = W.readdirSync();
      for (let X of J) {
        if (!G || G(X)) {
          yield Q ? X : X.fullpath();
        }
        let F = X;
        if (X.isSymbolicLink()) {
          if (!Z || !(F = X.realpathSync())) {
            continue;
          }
          if (F.isUnknown()) {
            F.lstatSync();
          }
        }
        if (F.shouldWalk(I, Y)) {
          I.add(F);
        }
      }
    }
  }