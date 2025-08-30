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