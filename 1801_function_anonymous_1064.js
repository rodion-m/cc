(U$8, brA) => {
  var {
    BalancedPoolMissingUpstreamError: N74,
    InvalidArgumentError: L74
  } = E8();
  var {
    PoolBase: M74,
    kClients: aX,
    kNeedDrain: z61,
    kAddClient: O74,
    kRemoveClient: R74,
    kGetDispatcher: T74
  } = O90();
  var P74 = oa();
  var {
    kUrl: S90,
    kInterceptors: S74
  } = VZ();
  var {
    parseOrigin: krA
  } = s4();
  var _rA = Symbol("factory");
  var Hw1 = Symbol("options");
  var xrA = Symbol("kGreatestCommonDivisor");
  var Zg = Symbol("kCurrentWeight");
  var Gg = Symbol("kIndex");
  var uC = Symbol("kWeight");
  var zw1 = Symbol("kMaxWeightPerServer");
  var Dw1 = Symbol("kErrorPenalty");
  function j74(A, B) {
    if (A === 0) {
      return B;
    }
    while (B !== 0) {
      let Q = B;
      B = A % B;
      A = Q;
    }
    return A;
  }
  function y74(A, B) {
    return new P74(A, B);
  }
  class vrA extends M74 {
    constructor(A = [], {
      factory: B = y74,
      ...Q
    } = {}) {
      super();
      this[Hw1] = Q;
      this[Gg] = -1;
      this[Zg] = 0;
      this[zw1] = this[Hw1].maxWeightPerServer || 100;
      this[Dw1] = this[Hw1].errorPenalty || 15;
      if (!Array.isArray(A)) {
        A = [A];
      }
      if (typeof B !== "function") {
        throw new L74("factory must be a function.");
      }
      this[S74] = Q.interceptors?.BalancedPool && Array.isArray(Q.interceptors.BalancedPool) ? Q.interceptors.BalancedPool : [];
      this[_rA] = B;
      for (let Z of A) {
        this.addUpstream(Z);
      }
      this._updateBalancedPoolStats();
    }
    addUpstream(A) {
      let B = krA(A).origin;
      if (this[aX].find(Z => Z[S90].origin === B && Z.closed !== true && Z.destroyed !== true)) {
        return this;
      }
      let Q = this[_rA](B, Object.assign({}, this[Hw1]));
      this[O74](Q);
      Q.on("connect", () => {
        Q[uC] = Math.min(this[zw1], Q[uC] + this[Dw1]);
      });
      Q.on("connectionError", () => {
        Q[uC] = Math.max(1, Q[uC] - this[Dw1]);
        this._updateBalancedPoolStats();
      });
      Q.on("disconnect", (...Z) => {
        let G = Z[2];
        if (G && G.code === "UND_ERR_SOCKET") {
          Q[uC] = Math.max(1, Q[uC] - this[Dw1]);
          this._updateBalancedPoolStats();
        }
      });
      for (let Z of this[aX]) {
        Z[uC] = this[zw1];
      }
      this._updateBalancedPoolStats();
      return this;
    }
    _updateBalancedPoolStats() {
      let A = 0;
      for (let B = 0; B < this[aX].length; B++) {
        A = j74(this[aX][B][uC], A);
      }
      this[xrA] = A;
    }
    removeUpstream(A) {
      let B = krA(A).origin;
      let Q = this[aX].find(Z => Z[S90].origin === B && Z.closed !== true && Z.destroyed !== true);
      if (Q) {
        this[R74](Q);
      }
      return this;
    }
    get upstreams() {
      return this[aX].filter(A => A.closed !== true && A.destroyed !== true).map(A => A[S90].origin);
    }
    [T74]() {
      if (this[aX].length === 0) {
        throw new N74();
      }
      if (!this[aX].find(G => !G[z61] && G.closed !== true && G.destroyed !== true)) {
        return;
      }
      if (this[aX].map(G => G[z61]).reduce((G, Y) => G && Y, true)) {
        return;
      }
      let Q = 0;
      let Z = this[aX].findIndex(G => !G[z61]);
      while (Q++ < this[aX].length) {
        this[Gg] = (this[Gg] + 1) % this[aX].length;
        let G = this[aX][this[Gg]];
        if (G[uC] > this[aX][Z][uC] && !G[z61]) {
          Z = this[Gg];
        }
        if (this[Gg] === 0) {
          this[Zg] = this[Zg] - this[xrA];
          if (this[Zg] <= 0) {
            this[Zg] = this[zw1];
          }
        }
        if (G[uC] >= this[Zg] && !G[z61]) {
          return G;
        }
      }
      this[Zg] = this[aX][Z][uC];
      this[Gg] = Z;
      return this[aX][Z];
    }
  }
  brA.exports = vrA;
}