class v$B extends y$B {
    constructor(A, B, Q) {
      super(Q);
      this.T = A;
      this.C = B;
      if (this.iteratorType === 0) {
        this.pre = function () {
          if (this.T === this.C.i) {
            cm();
          }
          this.T = this.T.I();
          return this;
        };
        this.next = function () {
          if (this.T === this.C) {
            cm();
          }
          this.T = this.T.B();
          return this;
        };
      } else {
        this.pre = function () {
          if (this.T === this.C.h) {
            cm();
          }
          this.T = this.T.B();
          return this;
        };
        this.next = function () {
          if (this.T === this.C) {
            cm();
          }
          this.T = this.T.I();
          return this;
        };
      }
    }
    get index() {
      let A = this.T;
      let B = this.C.o;
      if (A === this.C) {
        if (B) {
          return B.M - 1;
        }
        return 0;
      }
      let Q = 0;
      if (A.i) {
        Q += A.i.M;
      }
      while (A !== B) {
        let Z = A.o;
        if (A === Z.h) {
          Q += 1;
          if (Z.i) {
            Q += Z.i.M;
          }
        }
        A = Z;
      }
      return Q;
    }
    isAccessible() {
      return this.T !== this.C;
    }
  }