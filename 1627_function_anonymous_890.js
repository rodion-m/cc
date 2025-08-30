(CH8, OLA) => {
  var {
    defineProperty: QU1,
    getOwnPropertyDescriptor: zO9,
    getOwnPropertyNames: DO9
  } = Object;
  var CO9 = Object.prototype.hasOwnProperty;
  var vh = (A, B) => QU1(A, "name", {
    value: B,
    configurable: true
  });
  var UO9 = (A, B) => {
    for (var Q in B) {
      QU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var EO9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of DO9(B)) {
        if (!CO9.call(A, G) && G !== Q) {
          QU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = zO9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var $O9 = A => EO9(QU1({}, "__esModule", {
    value: true
  }), A);
  var NLA = {};
  UO9(NLA, {
    isBrowserNetworkError: () => MLA,
    isClockSkewCorrectedError: () => LLA,
    isClockSkewError: () => TO9,
    isRetryableByTrait: () => RO9,
    isServerError: () => SO9,
    isThrottlingError: () => PO9,
    isTransientError: () => me1
  });
  OLA.exports = $O9(NLA);
  var wO9 = ["AuthFailure", "InvalidSignatureException", "RequestExpired", "RequestInTheFuture", "RequestTimeTooSkewed", "SignatureDoesNotMatch"];
  var qO9 = ["BandwidthLimitExceeded", "EC2ThrottledException", "LimitExceededException", "PriorRequestNotComplete", "ProvisionedThroughputExceededException", "RequestLimitExceeded", "RequestThrottled", "RequestThrottledException", "SlowDown", "ThrottledException", "Throttling", "ThrottlingException", "TooManyRequestsException", "TransactionInProgressException"];
  var NO9 = ["TimeoutError", "RequestTimeout", "RequestTimeoutException"];
  var LO9 = [500, 502, 503, 504];
  var MO9 = ["ECONNRESET", "ECONNREFUSED", "EPIPE", "ETIMEDOUT"];
  var OO9 = ["EHOSTUNREACH", "ENETUNREACH", "ENOTFOUND"];
  var RO9 = vh(A => A.$retryable !== undefined, "isRetryableByTrait");
  var TO9 = vh(A => wO9.includes(A.name), "isClockSkewError");
  var LLA = vh(A => A.$metadata?.clockSkewCorrected, "isClockSkewCorrectedError");
  var MLA = vh(A => {
    let B = new Set(["Failed to fetch", "NetworkError when attempting to fetch resource", "The Internet connection appears to be offline", "Load failed", "Network request failed"]);
    if (!A || !(A instanceof TypeError)) {
      return false;
    }
    return B.has(A.message);
  }, "isBrowserNetworkError");
  var PO9 = vh(A => A.$metadata?.httpStatusCode === 429 || qO9.includes(A.name) || A.$retryable?.throttling == true, "isThrottlingError");
  var me1 = vh((A, B = 0) => LLA(A) || NO9.includes(A.name) || MO9.includes(A?.code || "") || OO9.includes(A?.code || "") || LO9.includes(A.$metadata?.httpStatusCode || 0) || MLA(A) || A.cause !== undefined && B <= 10 && me1(A.cause, B + 1), "isTransientError");
  var SO9 = vh(A => {
    if (A.$metadata?.httpStatusCode !== undefined) {
      let B = A.$metadata.httpStatusCode;
      if (B >= 500 && B <= 599 && !me1(A)) {
        return true;
      }
      return false;
    }
    return false;
  }, "isServerError");
}