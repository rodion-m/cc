class J21 {
  constructor(A) {
    if (A) {
      this.set(A);
    }
  }
  set(A, B, Q) {
    let Z = this;
    function G(I, W, J) {
      let X = W21(W);
      if (!X) {
        throw new Error("header name must be a non-empty string");
      }
      let F = P0.findKey(Z, X);
      if (!F || Z[F] === undefined || J === true || J === undefined && Z[F] !== false) {
        Z[F || W] = wX1(I);
      }
    }
    let Y = (I, W) => P0.forEach(I, (J, X) => G(J, X, W));
    if (P0.isPlainObject(A) || A instanceof this.constructor) {
      Y(A, B);
    } else if (P0.isString(A) && (A = A.trim()) && !gBQ(A)) {
      Y(Ux0(A), B);
    } else if (P0.isHeaders(A)) {
      for (let [I, W] of A.entries()) {
        G(W, I, Q);
      }
    } else if (A != null) {
      G(B, A, Q);
    }
    return this;
  }
  get(A, B) {
    A = W21(A);
    if (A) {
      let Q = P0.findKey(this, A);
      if (Q) {
        let Z = this[Q];
        if (!B) {
          return Z;
        }
        if (B === true) {
          return hBQ(Z);
        }
        if (P0.isFunction(B)) {
          return B.call(this, Z, Q);
        }
        if (P0.isRegExp(B)) {
          return B.exec(Z);
        }
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(A, B) {
    A = W21(A);
    if (A) {
      let Q = P0.findKey(this, A);
      return !!Q && this[Q] !== undefined && (!B || !!Tm1(this, this[Q], Q, B));
    }
    return false;
  }
  delete(A, B) {
    let Q = this;
    let Z = false;
    function G(Y) {
      Y = W21(Y);
      if (Y) {
        let I = P0.findKey(Q, Y);
        if (I && (!B || Tm1(Q, Q[I], I, B))) {
          delete Q[I];
          Z = true;
        }
      }
    }
    if (P0.isArray(A)) {
      A.forEach(G);
    } else {
      G(A);
    }
    return Z;
  }
  clear(A) {
    let B = Object.keys(this);
    let Q = B.length;
    let Z = false;
    while (Q--) {
      let G = B[Q];
      if (!A || Tm1(this, this[G], G, A, true)) {
        delete this[G];
        Z = true;
      }
    }
    return Z;
  }
  normalize(A) {
    let B = this;
    let Q = {};
    P0.forEach(this, (Z, G) => {
      let Y = P0.findKey(Q, G);
      if (Y) {
        B[Y] = wX1(Z);
        delete B[G];
        return;
      }
      let I = A ? uBQ(G) : String(G).trim();
      if (I !== G) {
        delete B[G];
      }
      B[I] = wX1(Z);
      Q[I] = true;
    });
    return this;
  }
  concat(...A) {
    return this.constructor.concat(this, ...A);
  }
  toJSON(A) {
    let B = Object.create(null);
    P0.forEach(this, (Q, Z) => {
      if (Q != null && Q !== false) {
        B[Z] = A && P0.isArray(Q) ? Q.join(", ") : Q;
      }
    });
    return B;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([A, B]) => A + ": " + B).join(`
`);
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(A) {
    if (A instanceof this) {
      return A;
    } else {
      return new this(A);
    }
  }
  static concat(A, ...B) {
    let Q = new this(A);
    B.forEach(Z => Q.set(Z));
    return Q;
  }
  static accessor(A) {
    let Q = (this[Ex0] = this[Ex0] = {
      accessors: {}
    }).accessors;
    let Z = this.prototype;
    function G(Y) {
      let I = W21(Y);
      if (!Q[I]) {
        mBQ(Z, Y);
        Q[I] = true;
      }
    }
    if (P0.isArray(A)) {
      A.forEach(G);
    } else {
      G(A);
    }
    return this;
  }
}