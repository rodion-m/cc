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