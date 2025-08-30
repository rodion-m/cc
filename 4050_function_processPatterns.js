processPatterns(A, B) {
    this.patterns = B;
    let Q = B.map(Z => [A, Z]);
    for (let [Z, G] of Q) {
      this.hasWalkedCache.storeWalked(Z, G);
      let Y = G.root();
      let I = G.isAbsolute() && this.opts.absolute !== false;
      if (Y) {
        Z = Z.resolve(Y === "/" && this.opts.root !== undefined ? this.opts.root : Y);
        let F = G.rest();
        if (!F) {
          this.matches.add(Z, true, false);
          continue;
        } else {
          G = F;
        }
      }
      if (Z.isENOENT()) {
        continue;
      }
      let W;
      let J;
      let X = false;
      while (typeof (W = G.pattern()) === "string" && (J = G.rest())) {
        Z = Z.resolve(W);
        G = J;
        X = true;
      }
      W = G.pattern();
      J = G.rest();
      if (X) {
        if (this.hasWalkedCache.hasWalked(Z, G)) {
          continue;
        }
        this.hasWalkedCache.storeWalked(Z, G);
      }
      if (typeof W === "string") {
        let F = W === ".." || W === "" || W === ".";
        this.matches.add(Z.resolve(W), I, F);
        continue;
      } else if (W === OJ) {
        if (!Z.isSymbolicLink() || this.follow || G.checkFollowGlobstar()) {
          this.subwalks.add(Z, G);
        }
        let F = J?.pattern();
        let V = J?.rest();
        if (!J || (F === "" || F === ".") && !V) {
          this.matches.add(Z, I, F === "" || F === ".");
        } else if (F === "..") {
          let K = Z.parent || Z;
          if (!V) {
            this.matches.add(K, I, true);
          } else if (!this.hasWalkedCache.hasWalked(K, V)) {
            this.subwalks.add(K, V);
          }
        }
      } else if (W instanceof RegExp) {
        this.subwalks.add(Z, G);
      }
    }
    return this;
  }