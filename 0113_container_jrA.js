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