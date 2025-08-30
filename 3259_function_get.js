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