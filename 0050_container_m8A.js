class m8A {
    constructor({
      ignorecase: A = true,
      ignoreCase: B = A,
      allowRelativePaths: Q = false
    } = {}) {
      Vi(this, b8A, true);
      this._rules = new g8A(B);
      this._strictPathCheck = !Q;
      this._initCache();
    }
    _initCache() {
      this._ignoreCache = Object.create(null);
      this._testCache = Object.create(null);
    }
    add(A) {
      if (this._rules.add(A)) {
        this._initCache();
      }
      return this;
    }
    addPattern(A) {
      return this.add(A);
    }
    _test(A, B, Q, Z) {
      let G = A && TR.convert(A);
      TR(G, A, this._strictPathCheck ? R99 : f8A);
      return this._t(G, B, Q, Z);
    }
    checkIgnore(A) {
      if (!D99.test(A)) {
        return this.test(A);
      }
      let B = A.split(Fi).filter(Boolean);
      B.pop();
      if (B.length) {
        let Q = this._t(B.join(Fi) + Fi, this._testCache, true, B);
        if (Q.ignored) {
          return Q;
        }
      }
      return this._rules.test(A, false, sH1);
    }
    _t(A, B, Q, Z) {
      if (A in B) {
        return B[A];
      }
      if (!Z) {
        Z = A.split(Fi).filter(Boolean);
      }
      Z.pop();
      if (!Z.length) {
        return B[A] = this._rules.test(A, Q, TQ1);
      }
      let G = this._t(Z.join(Fi) + Fi, B, Q, Z);
      return B[A] = G.ignored ? G : this._rules.test(A, Q, TQ1);
    }
    ignores(A) {
      return this._test(A, this._ignoreCache, false).ignored;
    }
    createFilter() {
      return A => !this.ignores(A);
    }
    filter(A) {
      return x8A(A).filter(this.createFilter());
    }
    test(A) {
      return this._test(A, this._testCache, true);
    }
  }