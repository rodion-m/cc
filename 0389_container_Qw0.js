class Qw0 {
    constructor(A, B, Q = 1) {
      this.i = undefined;
      this.h = undefined;
      this.o = undefined;
      this.u = A;
      this.l = B;
      this.p = Q;
    }
    I() {
      let A = this;
      let B = A.o.o === A;
      if (B && A.p === 1) {
        A = A.h;
      } else if (A.i) {
        A = A.i;
        while (A.h) {
          A = A.h;
        }
      } else {
        if (B) {
          return A.o;
        }
        let Q = A.o;
        while (Q.i === A) {
          A = Q;
          Q = A.o;
        }
        A = Q;
      }
      return A;
    }
    B() {
      let A = this;
      if (A.h) {
        A = A.h;
        while (A.i) {
          A = A.i;
        }
        return A;
      } else {
        let B = A.o;
        while (B.h === A) {
          A = B;
          B = A.o;
        }
        if (A.h !== B) {
          return B;
        } else {
          return A;
        }
      }
    }
    _() {
      let A = this.o;
      let B = this.h;
      let Q = B.i;
      if (A.o === this) {
        A.o = B;
      } else if (A.i === this) {
        A.i = B;
      } else {
        A.h = B;
      }
      B.o = A;
      B.i = this;
      this.o = B;
      this.h = Q;
      if (Q) {
        Q.o = this;
      }
      return B;
    }
    g() {
      let A = this.o;
      let B = this.i;
      let Q = B.h;
      if (A.o === this) {
        A.o = B;
      } else if (A.i === this) {
        A.i = B;
      } else {
        A.h = B;
      }
      B.o = A;
      B.h = this;
      this.o = B;
      this.i = Q;
      if (Q) {
        Q.o = this;
      }
      return B;
    }
  }