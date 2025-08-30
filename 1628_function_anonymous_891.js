(UH8, xLA) => {
  var {
    defineProperty: ZU1,
    getOwnPropertyDescriptor: jO9,
    getOwnPropertyNames: yO9
  } = Object;
  var kO9 = Object.prototype.hasOwnProperty;
  var b$ = (A, B) => ZU1(A, "name", {
    value: B,
    configurable: true
  });
  var _O9 = (A, B) => {
    for (var Q in B) {
      ZU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var xO9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of yO9(B)) {
        if (!kO9.call(A, G) && G !== Q) {
          ZU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = jO9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var vO9 = A => xO9(ZU1({}, "__esModule", {
    value: true
  }), A);
  var TLA = {};
  _O9(TLA, {
    AdaptiveRetryStrategy: () => mO9,
    ConfiguredRetryStrategy: () => dO9,
    DEFAULT_MAX_ATTEMPTS: () => ce1,
    DEFAULT_RETRY_DELAY_BASE: () => m91,
    DEFAULT_RETRY_MODE: () => bO9,
    DefaultRateLimiter: () => SLA,
    INITIAL_RETRY_TOKENS: () => le1,
    INVOCATION_ID_HEADER: () => hO9,
    MAXIMUM_RETRY_DELAY: () => pe1,
    NO_RETRY_INCREMENT: () => _LA,
    REQUEST_HEADER: () => gO9,
    RETRY_COST: () => yLA,
    RETRY_MODES: () => PLA,
    StandardRetryStrategy: () => ie1,
    THROTTLING_RETRY_DELAY_BASE: () => jLA,
    TIMEOUT_RETRY_COST: () => kLA
  });
  xLA.exports = vO9(TLA);
  var PLA = (A => {
    A.STANDARD = "standard";
    A.ADAPTIVE = "adaptive";
    return A;
  })(PLA || {});
  var ce1 = 3;
  var bO9 = "standard";
  var fO9 = de1();
  var SLA = class A {
    constructor(B) {
      this.currentCapacity = 0;
      this.enabled = false;
      this.lastMaxRate = 0;
      this.measuredTxRate = 0;
      this.requestCount = 0;
      this.lastTimestamp = 0;
      this.timeWindow = 0;
      this.beta = B?.beta ?? 0.7;
      this.minCapacity = B?.minCapacity ?? 1;
      this.minFillRate = B?.minFillRate ?? 0.5;
      this.scaleConstant = B?.scaleConstant ?? 0.4;
      this.smooth = B?.smooth ?? 0.8;
      let Q = this.getCurrentTimeInSeconds();
      this.lastThrottleTime = Q;
      this.lastTxRateBucket = Math.floor(this.getCurrentTimeInSeconds());
      this.fillRate = this.minFillRate;
      this.maxCapacity = this.minCapacity;
    }
    static {
      b$(this, "DefaultRateLimiter");
    }
    static {
      this.setTimeoutFn = setTimeout;
    }
    getCurrentTimeInSeconds() {
      return Date.now() / 1000;
    }
    async getSendToken() {
      return this.acquireTokenBucket(1);
    }
    async acquireTokenBucket(B) {
      if (!this.enabled) {
        return;
      }
      this.refillTokenBucket();
      if (B > this.currentCapacity) {
        let Q = (B - this.currentCapacity) / this.fillRate * 1000;
        await new Promise(Z => A.setTimeoutFn(Z, Q));
      }
      this.currentCapacity = this.currentCapacity - B;
    }
    refillTokenBucket() {
      let B = this.getCurrentTimeInSeconds();
      if (!this.lastTimestamp) {
        this.lastTimestamp = B;
        return;
      }
      let Q = (B - this.lastTimestamp) * this.fillRate;
      this.currentCapacity = Math.min(this.maxCapacity, this.currentCapacity + Q);
      this.lastTimestamp = B;
    }
    updateClientSendingRate(B) {
      let Q;
      this.updateMeasuredRate();
      if (fO9.isThrottlingError(B)) {
        let G = !this.enabled ? this.measuredTxRate : Math.min(this.measuredTxRate, this.fillRate);
        this.lastMaxRate = G;
        this.calculateTimeWindow();
        this.lastThrottleTime = this.getCurrentTimeInSeconds();
        Q = this.cubicThrottle(G);
        this.enableTokenBucket();
      } else {
        this.calculateTimeWindow();
        Q = this.cubicSuccess(this.getCurrentTimeInSeconds());
      }
      let Z = Math.min(Q, this.measuredTxRate * 2);
      this.updateTokenBucketRate(Z);
    }
    calculateTimeWindow() {
      this.timeWindow = this.getPrecise(Math.pow(this.lastMaxRate * (1 - this.beta) / this.scaleConstant, 0.3333333333333333));
    }
    cubicThrottle(B) {
      return this.getPrecise(B * this.beta);
    }
    cubicSuccess(B) {
      return this.getPrecise(this.scaleConstant * Math.pow(B - this.lastThrottleTime - this.timeWindow, 3) + this.lastMaxRate);
    }
    enableTokenBucket() {
      this.enabled = true;
    }
    updateTokenBucketRate(B) {
      this.refillTokenBucket();
      this.fillRate = Math.max(B, this.minFillRate);
      this.maxCapacity = Math.max(B, this.minCapacity);
      this.currentCapacity = Math.min(this.currentCapacity, this.maxCapacity);
    }
    updateMeasuredRate() {
      let B = this.getCurrentTimeInSeconds();
      let Q = Math.floor(B * 2) / 2;
      this.requestCount++;
      if (Q > this.lastTxRateBucket) {
        let Z = this.requestCount / (Q - this.lastTxRateBucket);
        this.measuredTxRate = this.getPrecise(Z * this.smooth + this.measuredTxRate * (1 - this.smooth));
        this.requestCount = 0;
        this.lastTxRateBucket = Q;
      }
    }
    getPrecise(B) {
      return parseFloat(B.toFixed(8));
    }
  };
  var m91 = 100;
  var pe1 = 20000;
  var jLA = 500;
  var le1 = 500;
  var yLA = 5;
  var kLA = 10;
  var _LA = 1;
  var hO9 = "amz-sdk-invocation-id";
  var gO9 = "amz-sdk-request";
  var uO9 = b$(() => {
    let A = m91;
    return {
      computeNextBackoffDelay: b$(Z => {
        return Math.floor(Math.min(pe1, Math.random() * 2 ** Z * A));
      }, "computeNextBackoffDelay"),
      setDelayBase: b$(Z => {
        A = Z;
      }, "setDelayBase")
    };
  }, "getDefaultRetryBackoffStrategy");
  var RLA = b$(({
    retryDelay: A,
    retryCount: B,
    retryCost: Q
  }) => {
    return {
      getRetryCount: b$(() => B, "getRetryCount"),
      getRetryDelay: b$(() => Math.min(pe1, A), "getRetryDelay"),
      getRetryCost: b$(() => Q, "getRetryCost")
    };
  }, "createDefaultRetryToken");
  var ie1 = class {
    constructor(A) {
      this.maxAttempts = A;
      this.mode = "standard";
      this.capacity = le1;
      this.retryBackoffStrategy = uO9();
      this.maxAttemptsProvider = typeof A === "function" ? A : async () => A;
    }
    static {
      b$(this, "StandardRetryStrategy");
    }
    async acquireInitialRetryToken(A) {
      return RLA({
        retryDelay: m91,
        retryCount: 0
      });
    }
    async refreshRetryTokenForRetry(A, B) {
      let Q = await this.getMaxAttempts();
      if (this.shouldRetry(A, B, Q)) {
        let Z = B.errorType;
        this.retryBackoffStrategy.setDelayBase(Z === "THROTTLING" ? jLA : m91);
        let G = this.retryBackoffStrategy.computeNextBackoffDelay(A.getRetryCount());
        let Y = B.retryAfterHint ? Math.max(B.retryAfterHint.getTime() - Date.now() || 0, G) : G;
        let I = this.getCapacityCost(Z);
        this.capacity -= I;
        return RLA({
          retryDelay: Y,
          retryCount: A.getRetryCount() + 1,
          retryCost: I
        });
      }
      throw new Error("No retry token available");
    }
    recordSuccess(A) {
      this.capacity = Math.max(le1, this.capacity + (A.getRetryCost() ?? _LA));
    }
    getCapacity() {
      return this.capacity;
    }
    async getMaxAttempts() {
      try {
        return await this.maxAttemptsProvider();
      } catch (A) {
        console.warn(`Max attempts provider could not resolve. Using default of ${ce1}`);
        return ce1;
      }
    }
    shouldRetry(A, B, Q) {
      return A.getRetryCount() + 1 < Q && this.capacity >= this.getCapacityCost(B.errorType) && this.isRetryableError(B.errorType);
    }
    getCapacityCost(A) {
      if (A === "TRANSIENT") {
        return kLA;
      } else {
        return yLA;
      }
    }
    isRetryableError(A) {
      return A === "THROTTLING" || A === "TRANSIENT";
    }
  };
  var mO9 = class {
    constructor(A, B) {
      this.maxAttemptsProvider = A;
      this.mode = "adaptive";
      let {
        rateLimiter: Q
      } = B ?? {};
      this.rateLimiter = Q ?? new SLA();
      this.standardRetryStrategy = new ie1(A);
    }
    static {
      b$(this, "AdaptiveRetryStrategy");
    }
    async acquireInitialRetryToken(A) {
      await this.rateLimiter.getSendToken();
      return this.standardRetryStrategy.acquireInitialRetryToken(A);
    }
    async refreshRetryTokenForRetry(A, B) {
      this.rateLimiter.updateClientSendingRate(B);
      return this.standardRetryStrategy.refreshRetryTokenForRetry(A, B);
    }
    recordSuccess(A) {
      this.rateLimiter.updateClientSendingRate({});
      this.standardRetryStrategy.recordSuccess(A);
    }
  };
  var dO9 = class extends ie1 {
    static {
      b$(this, "ConfiguredRetryStrategy");
    }
    constructor(A, B = m91) {
      super(typeof A === "function" ? A : async () => A);
      if (typeof B === "number") {
        this.computeNextBackoffDelay = () => B;
      } else {
        this.computeNextBackoffDelay = B;
      }
    }
    async refreshRetryTokenForRetry(A, B) {
      let Q = await super.refreshRetryTokenForRetry(A, B);
      Q.getRetryDelay = () => this.computeNextBackoffDelay(Q.getRetryCount());
      return Q;
    }
  };
}