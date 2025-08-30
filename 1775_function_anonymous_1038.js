(pE8, snA) => {
  var y94 = l41();
  var {
    ClientDestroyedError: RQ0,
    ClientClosedError: k94,
    InvalidArgumentError: ka
  } = E8();
  var {
    kDestroy: _94,
    kClose: x94,
    kClosed: p41,
    kDestroyed: _a,
    kDispatch: TQ0,
    kInterceptors: rh
  } = VZ();
  var AT = Symbol("onDestroyed");
  var xa = Symbol("onClosed");
  var g$1 = Symbol("Intercepted Dispatch");
  class anA extends y94 {
    constructor() {
      super();
      this[_a] = false;
      this[AT] = null;
      this[p41] = false;
      this[xa] = [];
    }
    get destroyed() {
      return this[_a];
    }
    get closed() {
      return this[p41];
    }
    get interceptors() {
      return this[rh];
    }
    set interceptors(A) {
      if (A) {
        for (let B = A.length - 1; B >= 0; B--) {
          if (typeof this[rh][B] !== "function") {
            throw new ka("interceptor must be an function");
          }
        }
      }
      this[rh] = A;
    }
    close(A) {
      if (A === undefined) {
        return new Promise((Q, Z) => {
          this.close((G, Y) => {
            if (G) {
              return Z(G);
            } else {
              return Q(Y);
            }
          });
        });
      }
      if (typeof A !== "function") {
        throw new ka("invalid callback");
      }
      if (this[_a]) {
        queueMicrotask(() => A(new RQ0(), null));
        return;
      }
      if (this[p41]) {
        if (this[xa]) {
          this[xa].push(A);
        } else {
          queueMicrotask(() => A(null, null));
        }
        return;
      }
      this[p41] = true;
      this[xa].push(A);
      let B = () => {
        let Q = this[xa];
        this[xa] = null;
        for (let Z = 0; Z < Q.length; Z++) {
          Q[Z](null, null);
        }
      };
      this[x94]().then(() => this.destroy()).then(() => {
        queueMicrotask(B);
      });
    }
    destroy(A, B) {
      if (typeof A === "function") {
        B = A;
        A = null;
      }
      if (B === undefined) {
        return new Promise((Z, G) => {
          this.destroy(A, (Y, I) => {
            if (Y) {
              return G(Y);
            } else {
              return Z(I);
            }
          });
        });
      }
      if (typeof B !== "function") {
        throw new ka("invalid callback");
      }
      if (this[_a]) {
        if (this[AT]) {
          this[AT].push(B);
        } else {
          queueMicrotask(() => B(null, null));
        }
        return;
      }
      if (!A) {
        A = new RQ0();
      }
      this[_a] = true;
      this[AT] = this[AT] || [];
      this[AT].push(B);
      let Q = () => {
        let Z = this[AT];
        this[AT] = null;
        for (let G = 0; G < Z.length; G++) {
          Z[G](null, null);
        }
      };
      this[_94](A).then(() => {
        queueMicrotask(Q);
      });
    }
    [g$1](A, B) {
      if (!this[rh] || this[rh].length === 0) {
        this[g$1] = this[TQ0];
        return this[TQ0](A, B);
      }
      let Q = this[TQ0].bind(this);
      for (let Z = this[rh].length - 1; Z >= 0; Z--) {
        Q = this[rh][Z](Q);
      }
      this[g$1] = Q;
      return Q(A, B);
    }
    dispatch(A, B) {
      if (!B || typeof B !== "object") {
        throw new ka("handler must be an object");
      }
      try {
        if (!A || typeof A !== "object") {
          throw new ka("opts must be an object.");
        }
        if (this[_a] || this[AT]) {
          throw new RQ0();
        }
        if (this[p41]) {
          throw new k94();
        }
        return this[g$1](A, B);
      } catch (Q) {
        if (typeof B.onError !== "function") {
          throw new ka("invalid onError method");
        }
        B.onError(Q);
        return false;
      }
    }
  }
  snA.exports = anA;
}