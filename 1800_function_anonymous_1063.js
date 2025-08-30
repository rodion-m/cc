(C$8, yrA) => {
  var {
    PoolBase: z74,
    kClients: RrA,
    kNeedDrain: D74,
    kAddClient: C74,
    kGetDispatcher: U74
  } = O90();
  var E74 = V61();
  var {
    InvalidArgumentError: R90
  } = E8();
  var TrA = s4();
  var {
    kUrl: PrA,
    kInterceptors: $74
  } = VZ();
  var w74 = i41();
  var T90 = Symbol("options");
  var P90 = Symbol("connections");
  var SrA = Symbol("factory");
  function q74(A, B) {
    return new E74(A, B);
  }
  class jrA extends z74 {
    constructor(A, {
      connections: B,
      factory: Q = q74,
      connect: Z,
      connectTimeout: G,
      tls: Y,
      maxCachedSessions: I,
      socketPath: W,
      autoSelectFamily: J,
      autoSelectFamilyAttemptTimeout: X,
      allowH2: F,
      ...V
    } = {}) {
      super();
      if (B != null && (!Number.isFinite(B) || B < 0)) {
        throw new R90("invalid connections");
      }
      if (typeof Q !== "function") {
        throw new R90("factory must be a function.");
      }
      if (Z != null && typeof Z !== "function" && typeof Z !== "object") {
        throw new R90("connect must be a function or an object");
      }
      if (typeof Z !== "function") {
        Z = w74({
          ...Y,
          maxCachedSessions: I,
          allowH2: F,
          socketPath: W,
          timeout: G,
          ...(J ? {
            autoSelectFamily: J,
            autoSelectFamilyAttemptTimeout: X
          } : undefined),
          ...Z
        });
      }
      this[$74] = V.interceptors?.Pool && Array.isArray(V.interceptors.Pool) ? V.interceptors.Pool : [];
      this[P90] = B || null;
      this[PrA] = TrA.parseOrigin(A);
      this[T90] = {
        ...TrA.deepClone(V),
        connect: Z,
        allowH2: F
      };
      this[T90].interceptors = V.interceptors ? {
        ...V.interceptors
      } : undefined;
      this[SrA] = Q;
    }
    [U74]() {
      for (let A of this[RrA]) {
        if (!A[D74]) {
          return A;
        }
      }
      if (!this[P90] || this[RrA].length < this[P90]) {
        let A = this[SrA](this[PrA], this[T90]);
        this[C74](A);
        return A;
      }
    }
  }
  yrA.exports = jrA;
}