class b$B extends x$B {
    constructor(A = [], B, Q) {
      super(B, Q);
      let Z = this;
      A.forEach(function (G) {
        Z.setElement(G[0], G[1]);
      });
    }
    begin() {
      return new gw(this.C.i || this.C, this.C, this);
    }
    end() {
      return new gw(this.C, this.C, this);
    }
    rBegin() {
      return new gw(this.C.h || this.C, this.C, this, 1);
    }
    rEnd() {
      return new gw(this.C, this.C, this, 1);
    }
    front() {
      if (this.m === 0) {
        return;
      }
      let A = this.C.i;
      return [A.u, A.l];
    }
    back() {
      if (this.m === 0) {
        return;
      }
      let A = this.C.h;
      return [A.u, A.l];
    }
    lowerBound(A) {
      let B = this.R(this.v, A);
      return new gw(B, this.C, this);
    }
    upperBound(A) {
      let B = this.K(this.v, A);
      return new gw(B, this.C, this);
    }
    reverseLowerBound(A) {
      let B = this.L(this.v, A);
      return new gw(B, this.C, this);
    }
    reverseUpperBound(A) {
      let B = this.k(this.v, A);
      return new gw(B, this.C, this);
    }
    forEach(A) {
      this.U(function (B, Q, Z) {
        A([B.u, B.l], Q, Z);
      });
    }
    setElement(A, B, Q) {
      return this.q(A, B, Q);
    }
    getElementByPos(A) {
      if (A < 0 || A > this.m - 1) {
        throw new RangeError();
      }
      let B = this.U(A);
      return [B.u, B.l];
    }
    find(A) {
      let B = this.H(this.v, A);
      return new gw(B, this.C, this);
    }
    getElementByKey(A) {
      return this.H(this.v, A).l;
    }
    union(A) {
      let B = this;
      A.forEach(function (Q) {
        B.setElement(Q[0], Q[1]);
      });
      return this.m;
    }
    *[Symbol.iterator]() {
      let A = this.m;
      let B = this.U();
      for (let Q = 0; Q < A; ++Q) {
        let Z = B[Q];
        yield [Z.u, Z.l];
      }
    }
  }