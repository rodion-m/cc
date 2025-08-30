(PH8, WMA) => {
  var {
    defineProperty: YU1,
    getOwnPropertyDescriptor: NR9,
    getOwnPropertyNames: LR9
  } = Object;
  var MR9 = Object.prototype.hasOwnProperty;
  var sY = (A, B) => YU1(A, "name", {
    value: B,
    configurable: true
  });
  var OR9 = (A, B) => {
    for (var Q in B) {
      YU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var RR9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of LR9(B)) {
        if (!MR9.call(A, G) && G !== Q) {
          YU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = NR9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var TR9 = A => RR9(YU1({}, "__esModule", {
    value: true
  }), A);
  var aLA = {};
  OR9(aLA, {
    AdaptiveRetryStrategy: () => jR9,
    CONFIG_MAX_ATTEMPTS: () => B10,
    CONFIG_RETRY_MODE: () => BMA,
    ENV_MAX_ATTEMPTS: () => A10,
    ENV_RETRY_MODE: () => AMA,
    NODE_MAX_ATTEMPT_CONFIG_OPTIONS: () => yR9,
    NODE_RETRY_MODE_CONFIG_OPTIONS: () => _R9,
    StandardRetryStrategy: () => eLA,
    defaultDelayDecider: () => rLA,
    defaultRetryDecider: () => oLA,
    getOmitRetryHeadersPlugin: () => xR9,
    getRetryAfterHint: () => IMA,
    getRetryPlugin: () => uR9,
    omitRetryHeadersMiddleware: () => QMA,
    omitRetryHeadersMiddlewareOptions: () => ZMA,
    resolveRetryConfig: () => kR9,
    retryMiddleware: () => GMA,
    retryMiddlewareOptions: () => YMA
  });
  WMA.exports = TR9(aLA);
  var En = PNA();
  var sLA = u91();
  var pZ = eG();
  var PR9 = sY((A, B) => {
    let Q = A;
    let Z = B?.noRetryIncrement ?? pZ.NO_RETRY_INCREMENT;
    let G = B?.retryCost ?? pZ.RETRY_COST;
    let Y = B?.timeoutRetryCost ?? pZ.TIMEOUT_RETRY_COST;
    let I = A;
    let W = sY(V => V.name === "TimeoutError" ? Y : G, "getCapacityAmount");
    let J = sY(V => W(V) <= I, "hasRetryTokens");
    return Object.freeze({
      hasRetryTokens: J,
      retrieveRetryTokens: sY(V => {
        if (!J(V)) {
          throw new Error("No retry token available");
        }
        let K = W(V);
        I -= K;
        return K;
      }, "retrieveRetryTokens"),
      releaseRetryTokens: sY(V => {
        I += V ?? Z;
        I = Math.min(I, Q);
      }, "releaseRetryTokens")
    });
  }, "getDefaultRetryQuota");
  var rLA = sY((A, B) => Math.floor(Math.min(pZ.MAXIMUM_RETRY_DELAY, Math.random() * 2 ** B * A)), "defaultDelayDecider");
  var Ak = de1();
  var oLA = sY(A => {
    if (!A) {
      return false;
    }
    return Ak.isRetryableByTrait(A) || Ak.isClockSkewError(A) || Ak.isThrottlingError(A) || Ak.isTransientError(A);
  }, "defaultRetryDecider");
  var tLA = sY(A => {
    if (A instanceof Error) {
      return A;
    }
    if (A instanceof Object) {
      return Object.assign(new Error(), A);
    }
    if (typeof A === "string") {
      return new Error(A);
    }
    return new Error(`AWS SDK error wrapper for ${A}`);
  }, "asSdkError");
  var eLA = class {
    constructor(A, B) {
      this.maxAttemptsProvider = A;
      this.mode = pZ.RETRY_MODES.STANDARD;
      this.retryDecider = B?.retryDecider ?? oLA;
      this.delayDecider = B?.delayDecider ?? rLA;
      this.retryQuota = B?.retryQuota ?? PR9(pZ.INITIAL_RETRY_TOKENS);
    }
    static {
      sY(this, "StandardRetryStrategy");
    }
    shouldRetry(A, B, Q) {
      return B < Q && this.retryDecider(A) && this.retryQuota.hasRetryTokens(A);
    }
    async getMaxAttempts() {
      let A;
      try {
        A = await this.maxAttemptsProvider();
      } catch (B) {
        A = pZ.DEFAULT_MAX_ATTEMPTS;
      }
      return A;
    }
    async retry(A, B, Q) {
      let Z;
      let G = 0;
      let Y = 0;
      let I = await this.getMaxAttempts();
      let {
        request: W
      } = B;
      if (En.HttpRequest.isInstance(W)) {
        W.headers[pZ.INVOCATION_ID_HEADER] = sLA.v4();
      }
      while (true) {
        try {
          if (En.HttpRequest.isInstance(W)) {
            W.headers[pZ.REQUEST_HEADER] = `attempt=${G + 1}; max=${I}`;
          }
          if (Q?.beforeRequest) {
            await Q.beforeRequest();
          }
          let {
            response: J,
            output: X
          } = await A(B);
          if (Q?.afterRequest) {
            Q.afterRequest(J);
          }
          this.retryQuota.releaseRetryTokens(Z);
          X.$metadata.attempts = G + 1;
          X.$metadata.totalRetryDelay = Y;
          return {
            response: J,
            output: X
          };
        } catch (J) {
          let X = tLA(J);
          G++;
          if (this.shouldRetry(X, G, I)) {
            Z = this.retryQuota.retrieveRetryTokens(X);
            let F = this.delayDecider(Ak.isThrottlingError(X) ? pZ.THROTTLING_RETRY_DELAY_BASE : pZ.DEFAULT_RETRY_DELAY_BASE, G);
            let V = SR9(X.$response);
            let K = Math.max(V || 0, F);
            Y += K;
            await new Promise(H => setTimeout(H, K));
            continue;
          }
          if (!X.$metadata) {
            X.$metadata = {};
          }
          X.$metadata.attempts = G;
          X.$metadata.totalRetryDelay = Y;
          throw X;
        }
      }
    }
  };
  var SR9 = sY(A => {
    if (!En.HttpResponse.isInstance(A)) {
      return;
    }
    let B = Object.keys(A.headers).find(Y => Y.toLowerCase() === "retry-after");
    if (!B) {
      return;
    }
    let Q = A.headers[B];
    let Z = Number(Q);
    if (!Number.isNaN(Z)) {
      return Z * 1000;
    }
    return new Date(Q).getTime() - Date.now();
  }, "getDelayFromRetryAfterHeader");
  var jR9 = class extends eLA {
    static {
      sY(this, "AdaptiveRetryStrategy");
    }
    constructor(A, B) {
      let {
        rateLimiter: Q,
        ...Z
      } = B ?? {};
      super(A, Z);
      this.rateLimiter = Q ?? new pZ.DefaultRateLimiter();
      this.mode = pZ.RETRY_MODES.ADAPTIVE;
    }
    async retry(A, B) {
      return super.retry(A, B, {
        beforeRequest: async () => {
          return this.rateLimiter.getSendToken();
        },
        afterRequest: Q => {
          this.rateLimiter.updateClientSendingRate(Q);
        }
      });
    }
  };
  var nLA = D8();
  var A10 = "AWS_MAX_ATTEMPTS";
  var B10 = "max_attempts";
  var yR9 = {
    environmentVariableSelector: A => {
      let B = A[A10];
      if (!B) {
        return;
      }
      let Q = parseInt(B);
      if (Number.isNaN(Q)) {
        throw new Error(`Environment variable ${A10} mast be a number, got "${B}"`);
      }
      return Q;
    },
    configFileSelector: A => {
      let B = A[B10];
      if (!B) {
        return;
      }
      let Q = parseInt(B);
      if (Number.isNaN(Q)) {
        throw new Error(`Shared config file entry ${B10} mast be a number, got "${B}"`);
      }
      return Q;
    },
    default: pZ.DEFAULT_MAX_ATTEMPTS
  };
  var kR9 = sY(A => {
    let {
      retryStrategy: B,
      retryMode: Q,
      maxAttempts: Z
    } = A;
    let G = nLA.normalizeProvider(Z ?? pZ.DEFAULT_MAX_ATTEMPTS);
    return Object.assign(A, {
      maxAttempts: G,
      retryStrategy: async () => {
        if (B) {
          return B;
        }
        if ((await nLA.normalizeProvider(Q)()) === pZ.RETRY_MODES.ADAPTIVE) {
          return new pZ.AdaptiveRetryStrategy(G);
        }
        return new pZ.StandardRetryStrategy(G);
      }
    });
  }, "resolveRetryConfig");
  var AMA = "AWS_RETRY_MODE";
  var BMA = "retry_mode";
  var _R9 = {
    environmentVariableSelector: A => A[AMA],
    configFileSelector: A => A[BMA],
    default: pZ.DEFAULT_RETRY_MODE
  };
  var QMA = sY(() => A => async B => {
    let {
      request: Q
    } = B;
    if (En.HttpRequest.isInstance(Q)) {
      delete Q.headers[pZ.INVOCATION_ID_HEADER];
      delete Q.headers[pZ.REQUEST_HEADER];
    }
    return A(B);
  }, "omitRetryHeadersMiddleware");
  var ZMA = {
    name: "omitRetryHeadersMiddleware",
    tags: ["RETRY", "HEADERS", "OMIT_RETRY_HEADERS"],
    relation: "before",
    toMiddleware: "awsAuthMiddleware",
    override: true
  };
  var xR9 = sY(A => ({
    applyToStack: B => {
      B.addRelativeTo(QMA(), ZMA);
    }
  }), "getOmitRetryHeadersPlugin");
  var vR9 = cLA();
  var bR9 = iLA();
  var GMA = sY(A => (B, Q) => async Z => {
    let G = await A.retryStrategy();
    let Y = await A.maxAttempts();
    if (fR9(G)) {
      G = G;
      let I = await G.acquireInitialRetryToken(Q.partition_id);
      let W = new Error();
      let J = 0;
      let X = 0;
      let {
        request: F
      } = Z;
      let V = En.HttpRequest.isInstance(F);
      if (V) {
        F.headers[pZ.INVOCATION_ID_HEADER] = sLA.v4();
      }
      while (true) {
        try {
          if (V) {
            F.headers[pZ.REQUEST_HEADER] = `attempt=${J + 1}; max=${Y}`;
          }
          let {
            response: K,
            output: H
          } = await B(Z);
          G.recordSuccess(I);
          H.$metadata.attempts = J + 1;
          H.$metadata.totalRetryDelay = X;
          return {
            response: K,
            output: H
          };
        } catch (K) {
          let H = hR9(K);
          W = tLA(K);
          if (V && bR9.isStreamingPayload(F)) {
            (Q.logger instanceof vR9.NoOpLogger ? console : Q.logger)?.warn("An error was encountered in a non-retryable streaming request.");
            throw W;
          }
          try {
            I = await G.refreshRetryTokenForRetry(I, H);
          } catch (D) {
            if (!W.$metadata) {
              W.$metadata = {};
            }
            W.$metadata.attempts = J + 1;
            W.$metadata.totalRetryDelay = X;
            throw W;
          }
          J = I.getRetryCount();
          let z = I.getRetryDelay();
          X += z;
          await new Promise(D => setTimeout(D, z));
        }
      }
    } else {
      G = G;
      if (G?.mode) {
        Q.userAgent = [...(Q.userAgent || []), ["cfg/retry-mode", G.mode]];
      }
      return G.retry(B, Z);
    }
  }, "retryMiddleware");
  var fR9 = sY(A => typeof A.acquireInitialRetryToken !== "undefined" && typeof A.refreshRetryTokenForRetry !== "undefined" && typeof A.recordSuccess !== "undefined", "isRetryStrategyV2");
  var hR9 = sY(A => {
    let B = {
      error: A,
      errorType: gR9(A)
    };
    let Q = IMA(A.$response);
    if (Q) {
      B.retryAfterHint = Q;
    }
    return B;
  }, "getRetryErrorInfo");
  var gR9 = sY(A => {
    if (Ak.isThrottlingError(A)) {
      return "THROTTLING";
    }
    if (Ak.isTransientError(A)) {
      return "TRANSIENT";
    }
    if (Ak.isServerError(A)) {
      return "SERVER_ERROR";
    }
    return "CLIENT_ERROR";
  }, "getRetryErrorType");
  var YMA = {
    name: "retryMiddleware",
    tags: ["RETRY"],
    step: "finalizeRequest",
    priority: "high",
    override: true
  };
  var uR9 = sY(A => ({
    applyToStack: B => {
      B.add(GMA(A), YMA);
    }
  }), "getRetryPlugin");
  var IMA = sY(A => {
    if (!En.HttpResponse.isInstance(A)) {
      return;
    }
    let B = Object.keys(A.headers).find(Y => Y.toLowerCase() === "retry-after");
    if (!B) {
      return;
    }
    let Q = A.headers[B];
    let Z = Number(Q);
    if (!Number.isNaN(Z)) {
      return new Date(Z * 1000);
    }
    return new Date(Q);
  }, "getRetryAfterHint");
}