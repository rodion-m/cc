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