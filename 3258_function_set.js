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