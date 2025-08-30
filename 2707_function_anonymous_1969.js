f$B => {
  Object.defineProperty(f$B, "t", {
    value: true
  });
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
  class j$B extends Qw0 {
    constructor() {
      super(...arguments);
      this.M = 1;
    }
    _() {
      let A = super._();
      this.O();
      A.O();
      return A;
    }
    g() {
      let A = super.g();
      this.O();
      A.O();
      return A;
    }
    O() {
      this.M = 1;
      if (this.i) {
        this.M += this.i.M;
      }
      if (this.h) {
        this.M += this.h.M;
      }
    }
  }
  class y$B {
    constructor(A = 0) {
      this.iteratorType = A;
    }
    equals(A) {
      return this.T === A.T;
    }
  }
  class k$B {
    constructor() {
      this.m = 0;
    }
    get length() {
      return this.m;
    }
    size() {
      return this.m;
    }
    empty() {
      return this.m === 0;
    }
  }
  class _$B extends k$B {}
  function cm() {
    throw new RangeError("Iterator access denied!");
  }
  class x$B extends _$B {
    constructor(A = function (Q, Z) {
      if (Q < Z) {
        return -1;
      }
      if (Q > Z) {
        return 1;
      }
      return 0;
    }, B = false) {
      super();
      this.v = undefined;
      this.A = A;
      this.enableIndex = B;
      this.N = B ? j$B : Qw0;
      this.C = new this.N();
    }
    R(A, B) {
      let Q = this.C;
      while (A) {
        let Z = this.A(A.u, B);
        if (Z < 0) {
          A = A.h;
        } else if (Z > 0) {
          Q = A;
          A = A.i;
        } else {
          return A;
        }
      }
      return Q;
    }
    K(A, B) {
      let Q = this.C;
      while (A) {
        if (this.A(A.u, B) <= 0) {
          A = A.h;
        } else {
          Q = A;
          A = A.i;
        }
      }
      return Q;
    }
    L(A, B) {
      let Q = this.C;
      while (A) {
        let Z = this.A(A.u, B);
        if (Z < 0) {
          Q = A;
          A = A.h;
        } else if (Z > 0) {
          A = A.i;
        } else {
          return A;
        }
      }
      return Q;
    }
    k(A, B) {
      let Q = this.C;
      while (A) {
        if (this.A(A.u, B) < 0) {
          Q = A;
          A = A.h;
        } else {
          A = A.i;
        }
      }
      return Q;
    }
    P(A) {
      while (true) {
        let B = A.o;
        if (B === this.C) {
          return;
        }
        if (A.p === 1) {
          A.p = 0;
          return;
        }
        if (A === B.i) {
          let Q = B.h;
          if (Q.p === 1) {
            Q.p = 0;
            B.p = 1;
            if (B === this.v) {
              this.v = B._();
            } else {
              B._();
            }
          } else if (Q.h && Q.h.p === 1) {
            Q.p = B.p;
            B.p = 0;
            Q.h.p = 0;
            if (B === this.v) {
              this.v = B._();
            } else {
              B._();
            }
            return;
          } else if (Q.i && Q.i.p === 1) {
            Q.p = 1;
            Q.i.p = 0;
            Q.g();
          } else {
            Q.p = 1;
            A = B;
          }
        } else {
          let Q = B.i;
          if (Q.p === 1) {
            Q.p = 0;
            B.p = 1;
            if (B === this.v) {
              this.v = B.g();
            } else {
              B.g();
            }
          } else if (Q.i && Q.i.p === 1) {
            Q.p = B.p;
            B.p = 0;
            Q.i.p = 0;
            if (B === this.v) {
              this.v = B.g();
            } else {
              B.g();
            }
            return;
          } else if (Q.h && Q.h.p === 1) {
            Q.p = 1;
            Q.h.p = 0;
            Q._();
          } else {
            Q.p = 1;
            A = B;
          }
        }
      }
    }
    S(A) {
      if (this.m === 1) {
        this.clear();
        return;
      }
      let B = A;
      while (B.i || B.h) {
        if (B.h) {
          B = B.h;
          while (B.i) {
            B = B.i;
          }
        } else {
          B = B.i;
        }
        let Z = A.u;
        A.u = B.u;
        B.u = Z;
        let G = A.l;
        A.l = B.l;
        B.l = G;
        A = B;
      }
      if (this.C.i === B) {
        this.C.i = B.o;
      } else if (this.C.h === B) {
        this.C.h = B.o;
      }
      this.P(B);
      let Q = B.o;
      if (B === Q.i) {
        Q.i = undefined;
      } else {
        Q.h = undefined;
      }
      this.m -= 1;
      this.v.p = 0;
      if (this.enableIndex) {
        while (Q !== this.C) {
          Q.M -= 1;
          Q = Q.o;
        }
      }
    }
    U(A) {
      let B = typeof A === "number" ? A : undefined;
      let Q = typeof A === "function" ? A : undefined;
      let Z = typeof A === "undefined" ? [] : undefined;
      let G = 0;
      let Y = this.v;
      let I = [];
      while (I.length || Y) {
        if (Y) {
          I.push(Y);
          Y = Y.i;
        } else {
          Y = I.pop();
          if (G === B) {
            return Y;
          }
          if (Z) {
            Z.push(Y);
          }
          if (Q) {
            Q(Y, G, this);
          }
          G += 1;
          Y = Y.h;
        }
      }
      return Z;
    }
    j(A) {
      while (true) {
        let B = A.o;
        if (B.p === 0) {
          return;
        }
        let Q = B.o;
        if (B === Q.i) {
          let Z = Q.h;
          if (Z && Z.p === 1) {
            Z.p = B.p = 0;
            if (Q === this.v) {
              return;
            }
            Q.p = 1;
            A = Q;
            continue;
          } else if (A === B.h) {
            A.p = 0;
            if (A.i) {
              A.i.o = B;
            }
            if (A.h) {
              A.h.o = Q;
            }
            B.h = A.i;
            Q.i = A.h;
            A.i = B;
            A.h = Q;
            if (Q === this.v) {
              this.v = A;
              this.C.o = A;
            } else {
              let G = Q.o;
              if (G.i === Q) {
                G.i = A;
              } else {
                G.h = A;
              }
            }
            A.o = Q.o;
            B.o = A;
            Q.o = A;
            Q.p = 1;
          } else {
            B.p = 0;
            if (Q === this.v) {
              this.v = Q.g();
            } else {
              Q.g();
            }
            Q.p = 1;
            return;
          }
        } else {
          let Z = Q.i;
          if (Z && Z.p === 1) {
            Z.p = B.p = 0;
            if (Q === this.v) {
              return;
            }
            Q.p = 1;
            A = Q;
            continue;
          } else if (A === B.i) {
            A.p = 0;
            if (A.i) {
              A.i.o = Q;
            }
            if (A.h) {
              A.h.o = B;
            }
            Q.h = A.i;
            B.i = A.h;
            A.i = Q;
            A.h = B;
            if (Q === this.v) {
              this.v = A;
              this.C.o = A;
            } else {
              let G = Q.o;
              if (G.i === Q) {
                G.i = A;
              } else {
                G.h = A;
              }
            }
            A.o = Q.o;
            B.o = A;
            Q.o = A;
            Q.p = 1;
          } else {
            B.p = 0;
            if (Q === this.v) {
              this.v = Q._();
            } else {
              Q._();
            }
            Q.p = 1;
            return;
          }
        }
        if (this.enableIndex) {
          B.O();
          Q.O();
          A.O();
        }
        return;
      }
    }
    q(A, B, Q) {
      if (this.v === undefined) {
        this.m += 1;
        this.v = new this.N(A, B, 0);
        this.v.o = this.C;
        this.C.o = this.C.i = this.C.h = this.v;
        return this.m;
      }
      let Z;
      let G = this.C.i;
      let Y = this.A(G.u, A);
      if (Y === 0) {
        G.l = B;
        return this.m;
      } else if (Y > 0) {
        G.i = new this.N(A, B);
        G.i.o = G;
        Z = G.i;
        this.C.i = Z;
      } else {
        let I = this.C.h;
        let W = this.A(I.u, A);
        if (W === 0) {
          I.l = B;
          return this.m;
        } else if (W < 0) {
          I.h = new this.N(A, B);
          I.h.o = I;
          Z = I.h;
          this.C.h = Z;
        } else {
          if (Q !== undefined) {
            let J = Q.T;
            if (J !== this.C) {
              let X = this.A(J.u, A);
              if (X === 0) {
                J.l = B;
                return this.m;
              } else if (X > 0) {
                let F = J.I();
                let V = this.A(F.u, A);
                if (V === 0) {
                  F.l = B;
                  return this.m;
                } else if (V < 0) {
                  Z = new this.N(A, B);
                  if (F.h === undefined) {
                    F.h = Z;
                    Z.o = F;
                  } else {
                    J.i = Z;
                    Z.o = J;
                  }
                }
              }
            }
          }
          if (Z === undefined) {
            Z = this.v;
            while (true) {
              let J = this.A(Z.u, A);
              if (J > 0) {
                if (Z.i === undefined) {
                  Z.i = new this.N(A, B);
                  Z.i.o = Z;
                  Z = Z.i;
                  break;
                }
                Z = Z.i;
              } else if (J < 0) {
                if (Z.h === undefined) {
                  Z.h = new this.N(A, B);
                  Z.h.o = Z;
                  Z = Z.h;
                  break;
                }
                Z = Z.h;
              } else {
                Z.l = B;
                return this.m;
              }
            }
          }
        }
      }
      if (this.enableIndex) {
        let I = Z.o;
        while (I !== this.C) {
          I.M += 1;
          I = I.o;
        }
      }
      this.j(Z);
      this.m += 1;
      return this.m;
    }
    H(A, B) {
      while (A) {
        let Q = this.A(A.u, B);
        if (Q < 0) {
          A = A.h;
        } else if (Q > 0) {
          A = A.i;
        } else {
          return A;
        }
      }
      return A || this.C;
    }
    clear() {
      this.m = 0;
      this.v = undefined;
      this.C.o = undefined;
      this.C.i = this.C.h = undefined;
    }
    updateKeyByIterator(A, B) {
      let Q = A.T;
      if (Q === this.C) {
        cm();
      }
      if (this.m === 1) {
        Q.u = B;
        return true;
      }
      let Z = Q.B().u;
      if (Q === this.C.i) {
        if (this.A(Z, B) > 0) {
          Q.u = B;
          return true;
        }
        return false;
      }
      let G = Q.I().u;
      if (Q === this.C.h) {
        if (this.A(G, B) < 0) {
          Q.u = B;
          return true;
        }
        return false;
      }
      if (this.A(G, B) >= 0 || this.A(Z, B) <= 0) {
        return false;
      }
      Q.u = B;
      return true;
    }
    eraseElementByPos(A) {
      if (A < 0 || A > this.m - 1) {
        throw new RangeError();
      }
      let B = this.U(A);
      this.S(B);
      return this.m;
    }
    eraseElementByKey(A) {
      if (this.m === 0) {
        return false;
      }
      let B = this.H(this.v, A);
      if (B === this.C) {
        return false;
      }
      this.S(B);
      return true;
    }
    eraseElementByIterator(A) {
      let B = A.T;
      if (B === this.C) {
        cm();
      }
      let Q = B.h === undefined;
      if (A.iteratorType === 0) {
        if (Q) {
          A.next();
        }
      } else if (!Q || B.i === undefined) {
        A.next();
      }
      this.S(B);
      return A;
    }
    getHeight() {
      if (this.m === 0) {
        return 0;
      }
      function A(B) {
        if (!B) {
          return 0;
        }
        return Math.max(A(B.i), A(B.h)) + 1;
      }
      return A(this.v);
    }
  }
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
  f$B.OrderedMap = b$B;
}