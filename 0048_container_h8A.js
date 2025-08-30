class h8A {
    constructor(A, B, Q, Z, G, Y) {
      this.pattern = A;
      this.mark = B;
      this.negative = G;
      Vi(this, "body", Q);
      Vi(this, "ignoreCase", Z);
      Vi(this, "regexPrefix", Y);
    }
    get regex() {
      let A = _8A + TQ1;
      if (this[A]) {
        return this[A];
      }
      return this._make(TQ1, A);
    }
    get checkRegex() {
      let A = _8A + sH1;
      if (this[A]) {
        return this[A];
      }
      return this._make(sH1, A);
    }
    _make(A, B) {
      let Q = this.regexPrefix.replace(w99, q99[A]);
      let Z = this.ignoreCase ? new RegExp(Q, "i") : new RegExp(Q);
      return Vi(this, B, Z);
    }
  }