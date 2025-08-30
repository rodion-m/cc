(E$8, prA) => {
  var {
    InvalidArgumentError: Cw1
  } = E8();
  var {
    kClients: Pk,
    kRunning: hrA,
    kClose: k74,
    kDestroy: _74,
    kDispatch: x74,
    kInterceptors: v74
  } = VZ();
  var b74 = va();
  var f74 = oa();
  var h74 = V61();
  var g74 = s4();
  var u74 = Vw1();
  var grA = Symbol("onConnect");
  var urA = Symbol("onDisconnect");
  var mrA = Symbol("onConnectionError");
  var m74 = Symbol("maxRedirections");
  var drA = Symbol("onDrain");
  var crA = Symbol("factory");
  var j90 = Symbol("options");
  function d74(A, B) {
    if (B && B.connections === 1) {
      return new h74(A, B);
    } else {
      return new f74(A, B);
    }
  }
  class lrA extends b74 {
    constructor({
      factory: A = d74,
      maxRedirections: B = 0,
      connect: Q,
      ...Z
    } = {}) {
      super();
      if (typeof A !== "function") {
        throw new Cw1("factory must be a function.");
      }
      if (Q != null && typeof Q !== "function" && typeof Q !== "object") {
        throw new Cw1("connect must be a function or an object");
      }
      if (!Number.isInteger(B) || B < 0) {
        throw new Cw1("maxRedirections must be a positive number");
      }
      if (Q && typeof Q !== "function") {
        Q = {
          ...Q
        };
      }
      this[v74] = Z.interceptors?.Agent && Array.isArray(Z.interceptors.Agent) ? Z.interceptors.Agent : [u74({
        maxRedirections: B
      })];
      this[j90] = {
        ...g74.deepClone(Z),
        connect: Q
      };
      this[j90].interceptors = Z.interceptors ? {
        ...Z.interceptors
      } : undefined;
      this[m74] = B;
      this[crA] = A;
      this[Pk] = new Map();
      this[drA] = (G, Y) => {
        this.emit("drain", G, [this, ...Y]);
      };
      this[grA] = (G, Y) => {
        this.emit("connect", G, [this, ...Y]);
      };
      this[urA] = (G, Y, I) => {
        this.emit("disconnect", G, [this, ...Y], I);
      };
      this[mrA] = (G, Y, I) => {
        this.emit("connectionError", G, [this, ...Y], I);
      };
    }
    get [hrA]() {
      let A = 0;
      for (let B of this[Pk].values()) {
        A += B[hrA];
      }
      return A;
    }
    [x74](A, B) {
      let Q;
      if (A.origin && (typeof A.origin === "string" || A.origin instanceof URL)) {
        Q = String(A.origin);
      } else {
        throw new Cw1("opts.origin must be a non-empty string or URL.");
      }
      let Z = this[Pk].get(Q);
      if (!Z) {
        Z = this[crA](A.origin, this[j90]).on("drain", this[drA]).on("connect", this[grA]).on("disconnect", this[urA]).on("connectionError", this[mrA]);
        this[Pk].set(Q, Z);
      }
      return Z.dispatch(A, B);
    }
    async [k74]() {
      let A = [];
      for (let B of this[Pk].values()) {
        A.push(B.close());
      }
      this[Pk].clear();
      await Promise.all(A);
    }
    async [_74](A) {
      let B = [];
      for (let Q of this[Pk].values()) {
        B.push(Q.destroy(A));
      }
      this[Pk].clear();
      await Promise.all(B);
    }
  }
  prA.exports = lrA;
}