_throttle(A, B, Q) {
    if (!this._throttled.has(A)) {
      this._throttled.set(A, new Map());
    }
    let Z = this._throttled.get(A);
    if (!Z) {
      throw new Error("invalid throttle");
    }
    let G = Z.get(B);
    if (G) {
      G.count++;
      return false;
    }
    let Y;
    let I = () => {
      let J = Z.get(B);
      let X = J ? J.count : 0;
      Z.delete(B);
      clearTimeout(Y);
      if (J) {
        clearTimeout(J.timeoutObject);
      }
      return X;
    };
    Y = setTimeout(I, Q);
    let W = {
      timeoutObject: Y,
      clear: I,
      count: 0
    };
    Z.set(B, W);
    return W;
  }