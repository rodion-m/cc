class OQ1 {
  hasWalkedCache;
  matches = new q8A();
  subwalks = new N8A();
  patterns;
  follow;
  dot;
  opts;
  constructor(A, B) {
    this.opts = A;
    this.follow = !!A.follow;
    this.dot = !!A.dot;
    this.hasWalkedCache = B ? B.copy() : new ss1();
  }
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
  subwalkTargets() {
    return this.subwalks.keys();
  }
  child() {
    return new OQ1(this.opts, this.hasWalkedCache);
  }
  filterEntries(A, B) {
    let Q = this.subwalks.get(A);
    let Z = this.child();
    for (let G of B) {
      for (let Y of Q) {
        let I = Y.isAbsolute();
        let W = Y.pattern();
        let J = Y.rest();
        if (W === OJ) {
          Z.testGlobstar(G, Y, J, I);
        } else if (W instanceof RegExp) {
          Z.testRegExp(G, W, J, I);
        } else {
          Z.testString(G, W, J, I);
        }
      }
    }
    return Z;
  }
  testGlobstar(A, B, Q, Z) {
    if (this.dot || !A.name.startsWith(".")) {
      if (!B.hasMore()) {
        this.matches.add(A, Z, false);
      }
      if (A.canReaddir()) {
        if (this.follow || !A.isSymbolicLink()) {
          this.subwalks.add(A, B);
        } else if (A.isSymbolicLink()) {
          if (Q && B.checkFollowGlobstar()) {
            this.subwalks.add(A, Q);
          } else if (B.markFollowGlobstar()) {
            this.subwalks.add(A, B);
          }
        }
      }
    }
    if (Q) {
      let G = Q.pattern();
      if (typeof G === "string" && G !== ".." && G !== "" && G !== ".") {
        this.testString(A, G, Q.rest(), Z);
      } else if (G === "..") {
        let Y = A.parent || A;
        this.subwalks.add(Y, Q);
      } else if (G instanceof RegExp) {
        this.testRegExp(A, G, Q.rest(), Z);
      }
    }
  }
  testRegExp(A, B, Q, Z) {
    if (!B.test(A.name)) {
      return;
    }
    if (!Q) {
      this.matches.add(A, Z, false);
    } else {
      this.subwalks.add(A, Q);
    }
  }
  testString(A, B, Q, Z) {
    if (!A.isNamed(B)) {
      return;
    }
    if (!Q) {
      this.matches.add(A, Z, false);
    } else {
      this.subwalks.add(A, Q);
    }
  }
}