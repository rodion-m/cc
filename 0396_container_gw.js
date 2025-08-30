class gw extends v$B {
    constructor(A, B, Q, Z) {
      super(A, B, Z);
      this.container = Q;
    }
    get pointer() {
      if (this.T === this.C) {
        cm();
      }
      let A = this;
      return new Proxy([], {
        get(B, Q) {
          if (Q === "0") {
            return A.T.u;
          } else if (Q === "1") {
            return A.T.l;
          }
          B[0] = A.T.u;
          B[1] = A.T.l;
          return B[Q];
        },
        set(B, Q, Z) {
          if (Q !== "1") {
            throw new TypeError("prop must be 1");
          }
          A.T.l = Z;
          return true;
        }
      });
    }
    copy() {
      return new gw(this.T, this.C, this.container, this.iteratorType);
    }
  }