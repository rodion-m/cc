pp2 => {
  Object.defineProperty(pp2, "__esModule", {
    value: true
  });
  pp2.getRetryConfig = RC6;
  async function RC6(A) {
    let B = lp2(A);
    if (!A || !A.config || !B && !A.config.retry) {
      return {
        shouldRetry: false
      };
    }
    B = B || {};
    B.currentRetryAttempt = B.currentRetryAttempt || 0;
    B.retry = B.retry === undefined || B.retry === null ? 3 : B.retry;
    B.httpMethodsToRetry = B.httpMethodsToRetry || ["GET", "HEAD", "PUT", "OPTIONS", "DELETE"];
    B.noResponseRetries = B.noResponseRetries === undefined || B.noResponseRetries === null ? 2 : B.noResponseRetries;
    B.retryDelayMultiplier = B.retryDelayMultiplier ? B.retryDelayMultiplier : 2;
    B.timeOfFirstRequest = B.timeOfFirstRequest ? B.timeOfFirstRequest : Date.now();
    B.totalTimeout = B.totalTimeout ? B.totalTimeout : Number.MAX_SAFE_INTEGER;
    B.maxRetryDelay = B.maxRetryDelay ? B.maxRetryDelay : Number.MAX_SAFE_INTEGER;
    let Q = [[100, 199], [408, 408], [429, 429], [500, 599]];
    B.statusCodesToRetry = B.statusCodesToRetry || Q;
    A.config.retryConfig = B;
    if (!(await (B.shouldRetry || TC6)(A))) {
      return {
        shouldRetry: false,
        config: A.config
      };
    }
    let G = PC6(B);
    A.config.retryConfig.currentRetryAttempt += 1;
    let Y = B.retryBackoff ? B.retryBackoff(A, G) : new Promise(I => {
      setTimeout(I, G);
    });
    if (B.onRetryAttempt) {
      B.onRetryAttempt(A);
    }
    await Y;
    return {
      shouldRetry: true,
      config: A.config
    };
  }
  function TC6(A) {
    let Q = lp2(A);
    if (A.name === "AbortError" || A.error?.name === "AbortError") {
      return false;
    }
    if (!Q || Q.retry === 0) {
      return false;
    }
    if (!A.response && (Q.currentRetryAttempt || 0) >= Q.noResponseRetries) {
      return false;
    }
    if (!A.config.method || Q.httpMethodsToRetry.indexOf(A.config.method.toUpperCase()) < 0) {
      return false;
    }
    if (A.response && A.response.status) {
      let Z = false;
      for (let [G, Y] of Q.statusCodesToRetry) {
        let I = A.response.status;
        if (I >= G && I <= Y) {
          Z = true;
          break;
        }
      }
      if (!Z) {
        return false;
      }
    }
    Q.currentRetryAttempt = Q.currentRetryAttempt || 0;
    if (Q.currentRetryAttempt >= Q.retry) {
      return false;
    }
    return true;
  }
  function lp2(A) {
    if (A && A.config && A.config.retryConfig) {
      return A.config.retryConfig;
    }
    return;
  }
  function PC6(A) {
    let Z = (A.currentRetryAttempt ? 0 : A.retryDelay ?? 100) + (Math.pow(A.retryDelayMultiplier, A.currentRetryAttempt) - 1) / 2 * 1000;
    let G = A.totalTimeout - (Date.now() - A.timeOfFirstRequest);
    return Math.min(Z, G, A.maxRetryDelay);
  }
}