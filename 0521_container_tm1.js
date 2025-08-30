class tm1 {
  constructor(A) {
    if (typeof A !== "function") {
      throw new TypeError("executor must be a function.");
    }
    let B;
    this.promise = new Promise(function Z(G) {
      B = G;
    });
    let Q = this;
    this.promise.then(Z => {
      if (!Q._listeners) {
        return;
      }
      let G = Q._listeners.length;
      while (G-- > 0) {
        Q._listeners[G](Z);
      }
      Q._listeners = null;
    });
    this.promise.then = Z => {
      let G;
      let Y = new Promise(I => {
        Q.subscribe(I);
        G = I;
      }).then(Z);
      Y.cancel = function I() {
        Q.unsubscribe(G);
      };
      return Y;
    };
    A(function Z(G, Y, I) {
      if (Q.reason) {
        return;
      }
      Q.reason = new oH(G, Y, I);
      B(Q.reason);
    });
  }
  throwIfRequested() {
    if (this.reason) {
      throw this.reason;
    }
  }
  subscribe(A) {
    if (this.reason) {
      A(this.reason);
      return;
    }
    if (this._listeners) {
      this._listeners.push(A);
    } else {
      this._listeners = [A];
    }
  }
  unsubscribe(A) {
    if (!this._listeners) {
      return;
    }
    let B = this._listeners.indexOf(A);
    if (B !== -1) {
      this._listeners.splice(B, 1);
    }
  }
  toAbortSignal() {
    let A = new AbortController();
    let B = Q => {
      A.abort(Q);
    };
    this.subscribe(B);
    A.signal.unsubscribe = () => this.unsubscribe(B);
    return A.signal;
  }
  static source() {
    let A;
    return {
      token: new tm1(function Q(Z) {
        A = Z;
      }),
      cancel: A
    };
  }
}