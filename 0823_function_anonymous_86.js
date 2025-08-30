QR => {
  var a4Q = QR && QR.__awaiter || function (A, B, Q, Z) {
    function G(Y) {
      if (Y instanceof Q) {
        return Y;
      } else {
        return new Q(function (I) {
          I(Y);
        });
      }
    }
    return new (Q ||= Promise)(function (Y, I) {
      function W(F) {
        try {
          X(Z.next(F));
        } catch (V) {
          I(V);
        }
      }
      function J(F) {
        try {
          X(Z.throw(F));
        } catch (V) {
          I(V);
        }
      }
      function X(F) {
        if (F.done) {
          Y(F.value);
        } else {
          G(F.value).then(W, J);
        }
      }
      X((Z = Z.apply(A, B || [])).next());
    });
  };
  Object.defineProperty(QR, "__esModule", {
    value: true
  });
  QR.ErrorBoundary = QR.EXCEPTION_ENDPOINT = undefined;
  var s4Q = vX();
  var r4Q = QF1();
  var o4Q = P21();
  QR.EXCEPTION_ENDPOINT = "https://statsigapi.net/v1/sdk_exception";
  var Pb0 = "[Statsig] UnknownError";
  class Sb0 {
    constructor(A, B, Q, Z) {
      this._sdkKey = A;
      this._options = B;
      this._emitter = Q;
      this._lastSeenError = Z;
      this._seen = new Set();
    }
    wrap(A) {
      try {
        let B = A;
        e4Q(B).forEach(Q => {
          let Z = B[Q];
          if ("$EB" in Z) {
            return;
          }
          B[Q] = (...G) => {
            return this._capture(Q, () => Z.apply(A, G));
          };
          B[Q].$EB = true;
        });
      } catch (B) {
        this._onError("eb:wrap", B);
      }
    }
    logError(A, B) {
      this._onError(A, B);
    }
    getLastSeenErrorAndReset() {
      let A = this._lastSeenError;
      this._lastSeenError = undefined;
      return A ?? null;
    }
    attachErrorIfNoneExists(A) {
      if (this._lastSeenError) {
        return;
      }
      this._lastSeenError = Tb0(A);
    }
    _capture(A, B) {
      try {
        let Q = B();
        if (Q && Q instanceof Promise) {
          return Q.catch(Z => this._onError(A, Z));
        }
        return Q;
      } catch (Q) {
        this._onError(A, Q);
        return null;
      }
    }
    _onError(A, B) {
      try {
        s4Q.Log.warn(`Caught error in ${A}`, {
          error: B
        });
        (() => a4Q(this, undefined, undefined, function* () {
          var Y;
          var X;
          let F = B ? B : Error(Pb0);
          let V = F instanceof Error;
          let K = V ? F.name : "No Name";
          let H = Tb0(F);
          this._lastSeenError = H;
          if (this._seen.has(K)) {
            return;
          }
          this._seen.add(K);
          if (this._options?.networkConfig?.preventAllNetworkTraffic) {
            if ((Y = this._emitter) !== null && Y !== undefined) {
              Y.call(this, {
                name: "error",
                error: B,
                tag: A
              });
            }
            return;
          }
          let z = r4Q.SDKType._get(this._sdkKey);
          let D = o4Q.StatsigMetadataProvider.get();
          let C = V ? F.stack : t4Q(F);
          let w = JSON.stringify(Object.assign({
            tag: A,
            exception: K,
            info: C
          }, Object.assign(Object.assign({}, D), {
            sdkType: z
          })));
          yield (this._options?.networkConfig?.networkOverrideFunc ?? fetch)(QR.EXCEPTION_ENDPOINT, {
            method: "POST",
            headers: {
              "STATSIG-API-KEY": this._sdkKey,
              "STATSIG-SDK-TYPE": String(z),
              "STATSIG-SDK-VERSION": String(D.sdkVersion),
              "Content-Type": "application/json"
            },
            body: w
          });
          if ((X = this._emitter) !== null && X !== undefined) {
            X.call(this, {
              name: "error",
              error: B,
              tag: A
            });
          }
        }))().then(() => {}).catch(() => {});
      } catch (Q) {}
    }
  }
  QR.ErrorBoundary = Sb0;
  function Tb0(A) {
    if (A instanceof Error) {
      return A;
    } else if (typeof A === "string") {
      return new Error(A);
    } else {
      return new Error("An unknown error occurred.");
    }
  }
  function t4Q(A) {
    try {
      return JSON.stringify(A);
    } catch (B) {
      return Pb0;
    }
  }
  function e4Q(A) {
    let B = new Set();
    let Q = Object.getPrototypeOf(A);
    while (Q && Q !== Object.prototype) {
      Object.getOwnPropertyNames(Q).filter(Z => typeof Q?.[Z] === "function").forEach(Z => B.add(Z));
      Q = Object.getPrototypeOf(Q);
    }
    return Array.from(B);
  }
}