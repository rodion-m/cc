class D$ {
  #A;
  #B;
  #Q;
  #Z;
  #G;
  #J;
  ttl;
  ttlResolution;
  ttlAutopurge;
  updateAgeOnGet;
  updateAgeOnHas;
  allowStale;
  noDisposeOnSet;
  noUpdateTTL;
  maxEntrySize;
  sizeCalculation;
  noDeleteOnFetchRejection;
  noDeleteOnStaleGet;
  allowStaleOnFetchAbort;
  allowStaleOnFetchRejection;
  ignoreFetchAbort;
  #Y;
  #F;
  #X;
  #V;
  #W;
  #U;
  #E;
  #z;
  #H;
  #L;
  #C;
  #M;
  #O;
  #w;
  #q;
  #N;
  #D;
  static unsafeExposeInternals(A) {
    return {
      starts: A.#O,
      ttls: A.#w,
      sizes: A.#M,
      keyMap: A.#X,
      keyList: A.#V,
      valList: A.#W,
      next: A.#U,
      prev: A.#E,
      get head() {
        return A.#z;
      },
      get tail() {
        return A.#H;
      },
      free: A.#L,
      isBackgroundFetch: B => A.#K(B),
      backgroundFetch: (B, Q, Z, G) => A.#h(B, Q, Z, G),
      moveToTail: B => A.#u(B),
      indexes: B => A.#T(B),
      rindexes: B => A.#P(B),
      isStale: B => A.#$(B)
    };
  }
  get max() {
    return this.#A;
  }
  get maxSize() {
    return this.#B;
  }
  get calculatedSize() {
    return this.#F;
  }
  get size() {
    return this.#Y;
  }
  get fetchMethod() {
    return this.#G;
  }
  get memoMethod() {
    return this.#J;
  }
  get dispose() {
    return this.#Q;
  }
  get disposeAfter() {
    return this.#Z;
  }
  constructor(A) {
    let {
      max: B = 0,
      ttl: Q,
      ttlResolution: Z = 1,
      ttlAutopurge: G,
      updateAgeOnGet: Y,
      updateAgeOnHas: I,
      allowStale: W,
      dispose: J,
      disposeAfter: X,
      noDisposeOnSet: F,
      noUpdateTTL: V,
      maxSize: K = 0,
      maxEntrySize: H = 0,
      sizeCalculation: z,
      fetchMethod: D,
      memoMethod: C,
      noDeleteOnFetchRejection: w,
      noDeleteOnStaleGet: L,
      allowStaleOnFetchRejection: N,
      allowStaleOnFetchAbort: T,
      ignoreFetchAbort: M
    } = A;
    if (B !== 0 && !qy(B)) {
      throw new TypeError("max option must be a nonnegative integer");
    }
    let P = B ? A8A(B) : Array;
    if (!P) {
      throw new Error("invalid max value: " + B);
    }
    this.#A = B;
    this.#B = K;
    this.maxEntrySize = H || this.#B;
    this.sizeCalculation = z;
    if (this.sizeCalculation) {
      if (!this.#B && !this.maxEntrySize) {
        throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
      }
      if (typeof this.sizeCalculation !== "function") {
        throw new TypeError("sizeCalculation set to non-function");
      }
    }
    if (C !== undefined && typeof C !== "function") {
      throw new TypeError("memoMethod must be a function if defined");
    }
    this.#J = C;
    if (D !== undefined && typeof D !== "function") {
      throw new TypeError("fetchMethod must be a function if specified");
    }
    this.#G = D;
    this.#N = !!D;
    this.#X = new Map();
    this.#V = new Array(B).fill(undefined);
    this.#W = new Array(B).fill(undefined);
    this.#U = new P(B);
    this.#E = new P(B);
    this.#z = 0;
    this.#H = 0;
    this.#L = Yi.create(B);
    this.#Y = 0;
    this.#F = 0;
    if (typeof J === "function") {
      this.#Q = J;
    }
    if (typeof X === "function") {
      this.#Z = X;
      this.#C = [];
    } else {
      this.#Z = undefined;
      this.#C = undefined;
    }
    this.#q = !!this.#Q;
    this.#D = !!this.#Z;
    this.noDisposeOnSet = !!F;
    this.noUpdateTTL = !!V;
    this.noDeleteOnFetchRejection = !!w;
    this.allowStaleOnFetchRejection = !!N;
    this.allowStaleOnFetchAbort = !!T;
    this.ignoreFetchAbort = !!M;
    if (this.maxEntrySize !== 0) {
      if (this.#B !== 0) {
        if (!qy(this.#B)) {
          throw new TypeError("maxSize must be a positive integer if specified");
        }
      }
      if (!qy(this.maxEntrySize)) {
        throw new TypeError("maxEntrySize must be a positive integer if specified");
      }
      this.#j();
    }
    this.allowStale = !!W;
    this.noDeleteOnStaleGet = !!L;
    this.updateAgeOnGet = !!Y;
    this.updateAgeOnHas = !!I;
    this.ttlResolution = qy(Z) || Z === 0 ? Z : 1;
    this.ttlAutopurge = !!G;
    this.ttl = Q || 0;
    if (this.ttl) {
      if (!qy(this.ttl)) {
        throw new TypeError("ttl must be a positive integer if specified");
      }
      this.#S();
    }
    if (this.#A === 0 && this.ttl === 0 && this.#B === 0) {
      throw new TypeError("At least one of max, maxSize, or ttl is required");
    }
    if (!this.ttlAutopurge && !this.#A && !this.#B) {
      if (CQ9("LRU_CACHE_UNBOUNDED")) {
        t5A.add("LRU_CACHE_UNBOUNDED");
        e5A("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", "LRU_CACHE_UNBOUNDED", D$);
      }
    }
  }
  getRemainingTTL(A) {
    if (this.#X.has(A)) {
      return Infinity;
    } else {
      return 0;
    }
  }
  #S() {
    let A = new HQ1(this.#A);
    let B = new HQ1(this.#A);
    this.#w = A;
    this.#O = B;
    this.#k = (G, Y, I = Gi.now()) => {
      B[G] = Y !== 0 ? I : 0;
      A[G] = Y;
      if (Y !== 0 && this.ttlAutopurge) {
        let W = setTimeout(() => {
          if (this.#$(G)) {
            this.#y(this.#V[G], "expire");
          }
        }, Y + 1);
        if (W.unref) {
          W.unref();
        }
      }
    };
    this.#R = G => {
      B[G] = A[G] !== 0 ? Gi.now() : 0;
    };
    this.#I = (G, Y) => {
      if (A[Y]) {
        let I = A[Y];
        let W = B[Y];
        if (!I || !W) {
          return;
        }
        G.ttl = I;
        G.start = W;
        G.now = Q || Z();
        let J = G.now - W;
        G.remainingTTL = I - J;
      }
    };
    let Q = 0;
    let Z = () => {
      let G = Gi.now();
      if (this.ttlResolution > 0) {
        Q = G;
        let Y = setTimeout(() => Q = 0, this.ttlResolution);
        if (Y.unref) {
          Y.unref();
        }
      }
      return G;
    };
    this.getRemainingTTL = G => {
      let Y = this.#X.get(G);
      if (Y === undefined) {
        return 0;
      }
      let I = A[Y];
      let W = B[Y];
      if (!I || !W) {
        return Infinity;
      }
      let J = (Q || Z()) - W;
      return I - J;
    };
    this.#$ = G => {
      let Y = B[G];
      let I = A[G];
      return !!I && !!Y && (Q || Z()) - Y > I;
    };
  }
  #R = () => {};
  #I = () => {};
  #k = () => {};
  #$ = () => false;
  #j() {
    let A = new HQ1(this.#A);
    this.#F = 0;
    this.#M = A;
    this.#_ = B => {
      this.#F -= A[B];
      A[B] = 0;
    };
    this.#v = (B, Q, Z, G) => {
      if (this.#K(Q)) {
        return 0;
      }
      if (!qy(Z)) {
        if (G) {
          if (typeof G !== "function") {
            throw new TypeError("sizeCalculation must be a function");
          }
          Z = G(Q, B);
          if (!qy(Z)) {
            throw new TypeError("sizeCalculation return invalid (expect positive integer)");
          }
        } else {
          throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
        }
      }
      return Z;
    };
    this.#x = (B, Q, Z) => {
      A[B] = Q;
      if (this.#B) {
        let G = this.#B - A[B];
        while (this.#F > G) {
          this.#f(true);
        }
      }
      this.#F += A[B];
      if (Z) {
        Z.entrySize = Q;
        Z.totalCalculatedSize = this.#F;
      }
    };
  }
  #_ = A => {};
  #x = (A, B, Q) => {};
  #v = (A, B, Q, Z) => {
    if (Q || Z) {
      throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
    }
    return 0;
  };
  *#T({
    allowStale: A = this.allowStale
  } = {}) {
    if (this.#Y) {
      for (let B = this.#H;;) {
        if (!this.#b(B)) {
          break;
        }
        if (A || !this.#$(B)) {
          yield B;
        }
        if (B === this.#z) {
          break;
        } else {
          B = this.#E[B];
        }
      }
    }
  }
  *#P({
    allowStale: A = this.allowStale
  } = {}) {
    if (this.#Y) {
      for (let B = this.#z;;) {
        if (!this.#b(B)) {
          break;
        }
        if (A || !this.#$(B)) {
          yield B;
        }
        if (B === this.#H) {
          break;
        } else {
          B = this.#U[B];
        }
      }
    }
  }
  #b(A) {
    return A !== undefined && this.#X.get(this.#V[A]) === A;
  }
  *entries() {
    for (let A of this.#T()) {
      if (this.#W[A] !== undefined && this.#V[A] !== undefined && !this.#K(this.#W[A])) {
        yield [this.#V[A], this.#W[A]];
      }
    }
  }
  *rentries() {
    for (let A of this.#P()) {
      if (this.#W[A] !== undefined && this.#V[A] !== undefined && !this.#K(this.#W[A])) {
        yield [this.#V[A], this.#W[A]];
      }
    }
  }
  *keys() {
    for (let A of this.#T()) {
      let B = this.#V[A];
      if (B !== undefined && !this.#K(this.#W[A])) {
        yield B;
      }
    }
  }
  *rkeys() {
    for (let A of this.#P()) {
      let B = this.#V[A];
      if (B !== undefined && !this.#K(this.#W[A])) {
        yield B;
      }
    }
  }
  *values() {
    for (let A of this.#T()) {
      if (this.#W[A] !== undefined && !this.#K(this.#W[A])) {
        yield this.#W[A];
      }
    }
  }
  *rvalues() {
    for (let A of this.#P()) {
      if (this.#W[A] !== undefined && !this.#K(this.#W[A])) {
        yield this.#W[A];
      }
    }
  }
  [Symbol.iterator]() {
    return this.entries();
  }
  [Symbol.toStringTag] = "LRUCache";
  find(A, B = {}) {
    for (let Q of this.#T()) {
      let Z = this.#W[Q];
      let G = this.#K(Z) ? Z.__staleWhileFetching : Z;
      if (G === undefined) {
        continue;
      }
      if (A(G, this.#V[Q], this)) {
        return this.get(this.#V[Q], B);
      }
    }
  }
  forEach(A, B = this) {
    for (let Q of this.#T()) {
      let Z = this.#W[Q];
      let G = this.#K(Z) ? Z.__staleWhileFetching : Z;
      if (G === undefined) {
        continue;
      }
      A.call(B, G, this.#V[Q], this);
    }
  }
  rforEach(A, B = this) {
    for (let Q of this.#P()) {
      let Z = this.#W[Q];
      let G = this.#K(Z) ? Z.__staleWhileFetching : Z;
      if (G === undefined) {
        continue;
      }
      A.call(B, G, this.#V[Q], this);
    }
  }
  purgeStale() {
    let A = false;
    for (let B of this.#P({
      allowStale: true
    })) {
      if (this.#$(B)) {
        this.#y(this.#V[B], "expire");
        A = true;
      }
    }
    return A;
  }
  info(A) {
    let B = this.#X.get(A);
    if (B === undefined) {
      return;
    }
    let Q = this.#W[B];
    let Z = this.#K(Q) ? Q.__staleWhileFetching : Q;
    if (Z === undefined) {
      return;
    }
    let G = {
      value: Z
    };
    if (this.#w && this.#O) {
      let Y = this.#w[B];
      let I = this.#O[B];
      if (Y && I) {
        let W = Y - (Gi.now() - I);
        G.ttl = W;
        G.start = Date.now();
      }
    }
    if (this.#M) {
      G.size = this.#M[B];
    }
    return G;
  }
  dump() {
    let A = [];
    for (let B of this.#T({
      allowStale: true
    })) {
      let Q = this.#V[B];
      let Z = this.#W[B];
      let G = this.#K(Z) ? Z.__staleWhileFetching : Z;
      if (G === undefined || Q === undefined) {
        continue;
      }
      let Y = {
        value: G
      };
      if (this.#w && this.#O) {
        Y.ttl = this.#w[B];
        let I = Gi.now() - this.#O[B];
        Y.start = Math.floor(Date.now() - I);
      }
      if (this.#M) {
        Y.size = this.#M[B];
      }
      A.unshift([Q, Y]);
    }
    return A;
  }
  load(A) {
    this.clear();
    for (let [B, Q] of A) {
      if (Q.start) {
        let Z = Date.now() - Q.start;
        Q.start = Gi.now() - Z;
      }
      this.set(B, Q.value, Q);
    }
  }
  set(A, B, Q = {}) {
    if (B === undefined) {
      this.delete(A);
      return this;
    }
    let {
      ttl: Z = this.ttl,
      start: G,
      noDisposeOnSet: Y = this.noDisposeOnSet,
      sizeCalculation: I = this.sizeCalculation,
      status: W
    } = Q;
    let {
      noUpdateTTL: J = this.noUpdateTTL
    } = Q;
    let X = this.#v(A, B, Q.size || 0, I);
    if (this.maxEntrySize && X > this.maxEntrySize) {
      if (W) {
        W.set = "miss";
        W.maxEntrySizeExceeded = true;
      }
      this.#y(A, "set");
      return this;
    }
    let F = this.#Y === 0 ? undefined : this.#X.get(A);
    if (F === undefined) {
      F = this.#Y === 0 ? this.#H : this.#L.length !== 0 ? this.#L.pop() : this.#Y === this.#A ? this.#f(false) : this.#Y;
      this.#V[F] = A;
      this.#W[F] = B;
      this.#X.set(A, F);
      this.#U[this.#H] = F;
      this.#E[F] = this.#H;
      this.#H = F;
      this.#Y++;
      this.#x(F, X, W);
      if (W) {
        W.set = "add";
      }
      J = false;
    } else {
      this.#u(F);
      let V = this.#W[F];
      if (B !== V) {
        if (this.#N && this.#K(V)) {
          V.__abortController.abort(new Error("replaced"));
          let {
            __staleWhileFetching: K
          } = V;
          if (K !== undefined && !Y) {
            if (this.#q) {
              this.#Q?.(K, A, "set");
            }
            if (this.#D) {
              this.#C?.push([K, A, "set"]);
            }
          }
        } else if (!Y) {
          if (this.#q) {
            this.#Q?.(V, A, "set");
          }
          if (this.#D) {
            this.#C?.push([V, A, "set"]);
          }
        }
        this.#_(F);
        this.#x(F, X, W);
        this.#W[F] = B;
        if (W) {
          W.set = "replace";
          let K = V && this.#K(V) ? V.__staleWhileFetching : V;
          if (K !== undefined) {
            W.oldValue = K;
          }
        }
      } else if (W) {
        W.set = "update";
      }
    }
    if (Z !== 0 && !this.#w) {
      this.#S();
    }
    if (this.#w) {
      if (!J) {
        this.#k(F, Z, G);
      }
      if (W) {
        this.#I(W, F);
      }
    }
    if (!Y && this.#D && this.#C) {
      let V = this.#C;
      let K;
      while (K = V?.shift()) {
        this.#Z?.(...K);
      }
    }
    return this;
  }
  pop() {
    try {
      while (this.#Y) {
        let A = this.#W[this.#z];
        this.#f(true);
        if (this.#K(A)) {
          if (A.__staleWhileFetching) {
            return A.__staleWhileFetching;
          }
        } else if (A !== undefined) {
          return A;
        }
      }
    } finally {
      if (this.#D && this.#C) {
        let A = this.#C;
        let B;
        while (B = A?.shift()) {
          this.#Z?.(...B);
        }
      }
    }
  }
  #f(A) {
    let B = this.#z;
    let Q = this.#V[B];
    let Z = this.#W[B];
    if (this.#N && this.#K(Z)) {
      Z.__abortController.abort(new Error("evicted"));
    } else if (this.#q || this.#D) {
      if (this.#q) {
        this.#Q?.(Z, Q, "evict");
      }
      if (this.#D) {
        this.#C?.push([Z, Q, "evict"]);
      }
    }
    this.#_(B);
    if (A) {
      this.#V[B] = undefined;
      this.#W[B] = undefined;
      this.#L.push(B);
    }
    if (this.#Y === 1) {
      this.#z = this.#H = 0;
      this.#L.length = 0;
    } else {
      this.#z = this.#U[B];
    }
    this.#X.delete(Q);
    this.#Y--;
    return B;
  }
  has(A, B = {}) {
    let {
      updateAgeOnHas: Q = this.updateAgeOnHas,
      status: Z
    } = B;
    let G = this.#X.get(A);
    if (G !== undefined) {
      let Y = this.#W[G];
      if (this.#K(Y) && Y.__staleWhileFetching === undefined) {
        return false;
      }
      if (!this.#$(G)) {
        if (Q) {
          this.#R(G);
        }
        if (Z) {
          Z.has = "hit";
          this.#I(Z, G);
        }
        return true;
      } else if (Z) {
        Z.has = "stale";
        this.#I(Z, G);
      }
    } else if (Z) {
      Z.has = "miss";
    }
    return false;
  }
  peek(A, B = {}) {
    let {
      allowStale: Q = this.allowStale
    } = B;
    let Z = this.#X.get(A);
    if (Z === undefined || !Q && this.#$(Z)) {
      return;
    }
    let G = this.#W[Z];
    if (this.#K(G)) {
      return G.__staleWhileFetching;
    } else {
      return G;
    }
  }
  #h(A, B, Q, Z) {
    let G = B === undefined ? undefined : this.#W[B];
    if (this.#K(G)) {
      return G;
    }
    let Y = new SH1();
    let {
      signal: I
    } = Q;
    I?.addEventListener("abort", () => Y.abort(I.reason), {
      signal: Y.signal
    });
    let W = {
      signal: Y.signal,
      options: Q,
      context: Z
    };
    let J = (z, D = false) => {
      let {
        aborted: C
      } = Y.signal;
      let w = Q.ignoreFetchAbort && z !== undefined;
      if (Q.status) {
        if (C && !D) {
          Q.status.fetchAborted = true;
          Q.status.fetchError = Y.signal.reason;
          if (w) {
            Q.status.fetchAbortIgnored = true;
          }
        } else {
          Q.status.fetchResolved = true;
        }
      }
      if (C && !w && !D) {
        return F(Y.signal.reason);
      }
      let L = K;
      if (this.#W[B] === K) {
        if (z === undefined) {
          if (L.__staleWhileFetching) {
            this.#W[B] = L.__staleWhileFetching;
          } else {
            this.#y(A, "fetch");
          }
        } else {
          if (Q.status) {
            Q.status.fetchUpdated = true;
          }
          this.set(A, z, W.options);
        }
      }
      return z;
    };
    let X = z => {
      if (Q.status) {
        Q.status.fetchRejected = true;
        Q.status.fetchError = z;
      }
      return F(z);
    };
    let F = z => {
      let {
        aborted: D
      } = Y.signal;
      let C = D && Q.allowStaleOnFetchAbort;
      let w = C || Q.allowStaleOnFetchRejection;
      let L = w || Q.noDeleteOnFetchRejection;
      let N = K;
      if (this.#W[B] === K) {
        if (!L || N.__staleWhileFetching === undefined) {
          this.#y(A, "fetch");
        } else if (!C) {
          this.#W[B] = N.__staleWhileFetching;
        }
      }
      if (w) {
        if (Q.status && N.__staleWhileFetching !== undefined) {
          Q.status.returnedStale = true;
        }
        return N.__staleWhileFetching;
      } else if (N.__returned === N) {
        throw z;
      }
    };
    let V = (z, D) => {
      let C = this.#G?.(A, G, W);
      if (C && C instanceof Promise) {
        C.then(w => z(w === undefined ? undefined : w), D);
      }
      Y.signal.addEventListener("abort", () => {
        if (!Q.ignoreFetchAbort || Q.allowStaleOnFetchAbort) {
          z(undefined);
          if (Q.allowStaleOnFetchAbort) {
            z = w => J(w, true);
          }
        }
      });
    };
    if (Q.status) {
      Q.status.fetchDispatched = true;
    }
    let K = new Promise(V).then(J, X);
    let H = Object.assign(K, {
      __abortController: Y,
      __staleWhileFetching: G,
      __returned: undefined
    });
    if (B === undefined) {
      this.set(A, H, {
        ...W.options,
        status: undefined
      });
      B = this.#X.get(A);
    } else {
      this.#W[B] = H;
    }
    return H;
  }
  #K(A) {
    if (!this.#N) {
      return false;
    }
    let B = A;
    return !!B && B instanceof Promise && B.hasOwnProperty("__staleWhileFetching") && B.__abortController instanceof SH1;
  }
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
  async forceFetch(A, B = {}) {
    let Q = await this.fetch(A, B);
    if (Q === undefined) {
      throw new Error("fetch() returned undefined");
    }
    return Q;
  }
  memo(A, B = {}) {
    let Q = this.#J;
    if (!Q) {
      throw new Error("no memoMethod provided to constructor");
    }
    let {
      context: Z,
      forceRefresh: G,
      ...Y
    } = B;
    let I = this.get(A, Y);
    if (!G && I !== undefined) {
      return I;
    }
    let W = Q(A, I, {
      options: Y,
      context: Z
    });
    this.set(A, W, Y);
    return W;
  }
  get(A, B = {}) {
    let {
      allowStale: Q = this.allowStale,
      updateAgeOnGet: Z = this.updateAgeOnGet,
      noDeleteOnStaleGet: G = this.noDeleteOnStaleGet,
      status: Y
    } = B;
    let I = this.#X.get(A);
    if (I !== undefined) {
      let W = this.#W[I];
      let J = this.#K(W);
      if (Y) {
        this.#I(Y, I);
      }
      if (this.#$(I)) {
        if (Y) {
          Y.get = "stale";
        }
        if (!J) {
          if (!G) {
            this.#y(A, "expire");
          }
          if (Y && Q) {
            Y.returnedStale = true;
          }
          if (Q) {
            return W;
          } else {
            return undefined;
          }
        } else {
          if (Y && Q && W.__staleWhileFetching !== undefined) {
            Y.returnedStale = true;
          }
          if (Q) {
            return W.__staleWhileFetching;
          } else {
            return undefined;
          }
        }
      } else {
        if (Y) {
          Y.get = "hit";
        }
        if (J) {
          return W.__staleWhileFetching;
        }
        this.#u(I);
        if (Z) {
          this.#R(I);
        }
        return W;
      }
    } else if (Y) {
      Y.get = "miss";
    }
  }
  #g(A, B) {
    this.#E[B] = A;
    this.#U[A] = B;
  }
  #u(A) {
    if (A !== this.#H) {
      if (A === this.#z) {
        this.#z = this.#U[A];
      } else {
        this.#g(this.#E[A], this.#U[A]);
      }
      this.#g(this.#H, A);
      this.#H = A;
    }
  }
  delete(A) {
    return this.#y(A, "delete");
  }
  #y(A, B) {
    let Q = false;
    if (this.#Y !== 0) {
      let Z = this.#X.get(A);
      if (Z !== undefined) {
        Q = true;
        if (this.#Y === 1) {
          this.#m(B);
        } else {
          this.#_(Z);
          let G = this.#W[Z];
          if (this.#K(G)) {
            G.__abortController.abort(new Error("deleted"));
          } else if (this.#q || this.#D) {
            if (this.#q) {
              this.#Q?.(G, A, B);
            }
            if (this.#D) {
              this.#C?.push([G, A, B]);
            }
          }
          this.#X.delete(A);
          this.#V[Z] = undefined;
          this.#W[Z] = undefined;
          if (Z === this.#H) {
            this.#H = this.#E[Z];
          } else if (Z === this.#z) {
            this.#z = this.#U[Z];
          } else {
            let Y = this.#E[Z];
            this.#U[Y] = this.#U[Z];
            let I = this.#U[Z];
            this.#E[I] = this.#E[Z];
          }
          this.#Y--;
          this.#L.push(Z);
        }
      }
    }
    if (this.#D && this.#C?.length) {
      let Z = this.#C;
      let G;
      while (G = Z?.shift()) {
        this.#Z?.(...G);
      }
    }
    return Q;
  }
  clear() {
    return this.#m("delete");
  }
  #m(A) {
    for (let B of this.#P({
      allowStale: true
    })) {
      let Q = this.#W[B];
      if (this.#K(Q)) {
        Q.__abortController.abort(new Error("deleted"));
      } else {
        let Z = this.#V[B];
        if (this.#q) {
          this.#Q?.(Q, Z, A);
        }
        if (this.#D) {
          this.#C?.push([Q, Z, A]);
        }
      }
    }
    this.#X.clear();
    this.#W.fill(undefined);
    this.#V.fill(undefined);
    if (this.#w && this.#O) {
      this.#w.fill(0);
      this.#O.fill(0);
    }
    if (this.#M) {
      this.#M.fill(0);
    }
    this.#z = 0;
    this.#H = 0;
    this.#L.length = 0;
    this.#F = 0;
    this.#Y = 0;
    if (this.#D && this.#C) {
      let B = this.#C;
      let Q;
      while (Q = B?.shift()) {
        this.#Z?.(...Q);
      }
    }
  }
}