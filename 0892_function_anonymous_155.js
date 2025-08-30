Vu0 => {
  Object.defineProperty(Vu0, "__esModule", {
    value: true
  });
  var Ju0 = 60000;
  function Xu0(A, B = Date.now()) {
    let Q = parseInt(`${A}`, 10);
    if (!isNaN(Q)) {
      return Q * 1000;
    }
    let Z = Date.parse(`${A}`);
    if (!isNaN(Z)) {
      return Z - B;
    }
    return Ju0;
  }
  function Fu0(A, B) {
    return A[B] || A.all || 0;
  }
  function WIQ(A, B, Q = Date.now()) {
    return Fu0(A, B) > Q;
  }
  function JIQ(A, {
    statusCode: B,
    headers: Q
  }, Z = Date.now()) {
    let G = {
      ...A
    };
    let Y = Q && Q["x-sentry-rate-limits"];
    let I = Q && Q["retry-after"];
    if (Y) {
      for (let W of Y.trim().split(",")) {
        let [J, X,,, F] = W.split(":", 5);
        let V = parseInt(J, 10);
        let K = (!isNaN(V) ? V : 60) * 1000;
        if (!X) {
          G.all = Z + K;
        } else {
          for (let H of X.split(";")) {
            if (H === "metric_bucket") {
              if (!F || F.split(";").includes("custom")) {
                G[H] = Z + K;
              }
            } else {
              G[H] = Z + K;
            }
          }
        }
      }
    } else if (I) {
      G.all = Z + Xu0(I, Z);
    } else if (B === 429) {
      G.all = Z + 60000;
    }
    return G;
  }
  Vu0.DEFAULT_RETRY_AFTER = Ju0;
  Vu0.disabledUntil = Fu0;
  Vu0.isRateLimited = WIQ;
  Vu0.parseRetryAfterHeader = Xu0;
  Vu0.updateRateLimits = JIQ;
}