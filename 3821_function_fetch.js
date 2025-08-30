async fetch(A, B = {}) {
    let {
      allowStale: Q = this.allowStale,
      updateAgeOnGet: Z = this.updateAgeOnGet,
      noDeleteOnStaleGet: G = this.noDeleteOnStaleGet,
      ttl: Y = this.ttl,
      noDisposeOnSet: I = this.noDisposeOnSet,
      size: W = 0,
      sizeCalculation: J = this.sizeCalculation,
      noUpdateTTL: X = this.noUpdateTTL,
      noDeleteOnFetchRejection: F = this.noDeleteOnFetchRejection,
      allowStaleOnFetchRejection: V = this.allowStaleOnFetchRejection,
      ignoreFetchAbort: K = this.ignoreFetchAbort,
      allowStaleOnFetchAbort: H = this.allowStaleOnFetchAbort,
      context: z,
      forceRefresh: D = false,
      status: C,
      signal: w
    } = B;
    if (!this.#N) {
      if (C) {
        C.fetch = "get";
      }
      return this.get(A, {
        allowStale: Q,
        updateAgeOnGet: Z,
        noDeleteOnStaleGet: G,
        status: C
      });
    }
    let L = {
      allowStale: Q,
      updateAgeOnGet: Z,
      noDeleteOnStaleGet: G,
      ttl: Y,
      noDisposeOnSet: I,
      size: W,
      sizeCalculation: J,
      noUpdateTTL: X,
      noDeleteOnFetchRejection: F,
      allowStaleOnFetchRejection: V,
      allowStaleOnFetchAbort: H,
      ignoreFetchAbort: K,
      status: C,
      signal: w
    };
    let N = this.#X.get(A);
    if (N === undefined) {
      if (C) {
        C.fetch = "miss";
      }
      let T = this.#h(A, N, L, z);
      return T.__returned = T;
    } else {
      let T = this.#W[N];
      if (this.#K(T)) {
        let j = Q && T.__staleWhileFetching !== undefined;
        if (C) {
          C.fetch = "inflight";
          if (j) {
            C.returnedStale = true;
          }
        }
        if (j) {
          return T.__staleWhileFetching;
        } else {
          return T.__returned = T;
        }
      }
      let M = this.#$(N);
      if (!D && !M) {
        if (C) {
          C.fetch = "hit";
        }
        this.#u(N);
        if (Z) {
          this.#R(N);
        }
        if (C) {
          this.#I(C, N);
        }
        return T;
      }
      let P = this.#h(A, N, L, z);
      let b = P.__staleWhileFetching !== undefined && Q;
      if (C) {
        C.fetch = M ? "stale" : "refresh";
        if (b && M) {
          C.returnedStale = true;
        }
      }
      if (b) {
        return P.__staleWhileFetching;
      } else {
        return P.__returned = P;
      }
    }
  }