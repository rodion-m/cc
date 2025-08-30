class Vf0 {
    constructor(A, B) {
      this._emitter = B;
      this._errorBoundary = null;
      this._timeout = k6Q;
      this._netConfig = {};
      this._options = {};
      this._leakyBucket = {};
      this._lastUsedInitUrl = null;
      if (A) {
        this._options = A;
      }
      if (this._options.networkConfig) {
        this._netConfig = this._options.networkConfig;
      }
      if (this._netConfig.networkTimeoutMs) {
        this._timeout = this._netConfig.networkTimeoutMs;
      }
      this._fallbackResolver = new R6Q.NetworkFallbackResolver(this._options);
    }
    setErrorBoundary(A) {
      this._errorBoundary = A;
      this._errorBoundary.wrap(this);
      this._errorBoundary.wrap(this._fallbackResolver);
      this._fallbackResolver.setErrorBoundary(A);
    }
    isBeaconSupported() {
      return typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function";
    }
    getLastUsedInitUrlAndReset() {
      let A = this._lastUsedInitUrl;
      this._lastUsedInitUrl = null;
      return A;
    }
    beacon(A) {
      return wl(this, undefined, undefined, function* () {
        if (!Yf0(A)) {
          return false;
        }
        let B = this._getInternalRequestArgs("POST", A);
        yield this._tryToCompressBody(B);
        let Q = yield this._getPopulatedURL(B);
        let Z = navigator;
        return Z.sendBeacon.bind(Z)(Q, B.body);
      });
    }
    post(A) {
      return wl(this, undefined, undefined, function* () {
        let B = this._getInternalRequestArgs("POST", A);
        this._tryEncodeBody(B);
        yield this._tryToCompressBody(B);
        return this._sendRequest(B);
      });
    }
    get(A) {
      let B = this._getInternalRequestArgs("GET", A);
      return this._sendRequest(B);
    }
    _sendRequest(A) {
      var Z;
      var G;
      return wl(this, undefined, undefined, function* () {
        if (!Yf0(A)) {
          return null;
        }
        if (this._netConfig.preventAllNetworkTraffic) {
          return null;
        }
        let {
          method: Y,
          body: I,
          retries: W,
          attempt: J
        } = A;
        let X = A.urlConfig.endpoint;
        if (this._isRateLimited(X)) {
          Ff.Log.warn(`Request to ${X} was blocked because you are making requests too frequently.`);
          return null;
        }
        let F = J ?? 1;
        let V = typeof AbortController !== "undefined" ? new AbortController() : null;
        let K = setTimeout(() => {
          if (V !== null && V !== undefined) {
            V.abort(`Timeout of ${this._timeout}ms expired.`);
          }
        }, this._timeout);
        let H = yield this._getPopulatedURL(A);
        let z = null;
        let D = y6Q._isUnloading();
        try {
          let C = {
            method: Y,
            body: I,
            headers: Object.assign({}, A.headers),
            signal: V?.signal,
            priority: A.priority,
            keepalive: D
          };
          m6Q(A, F);
          let w = this._leakyBucket[X];
          if (w) {
            w.lastRequestTime = Date.now();
            this._leakyBucket[X] = w;
          }
          z = yield (this._netConfig.networkOverrideFunc ?? fetch)(H, C);
          clearTimeout(K);
          if (!z.ok) {
            let T = yield z.text().catch(() => "No Text");
            let M = new Error(`NetworkError: ${H} ${T}`);
            M.name = "NetworkError";
            throw M;
          }
          let N = yield z.text();
          If0(A, z, F, N);
          this._fallbackResolver.tryBumpExpiryTime(A.sdkKey, A.urlConfig);
          return {
            body: N,
            code: z.status
          };
        } catch (C) {
          let w = g6Q(V, C);
          let L = u6Q(V);
          If0(A, z, F, "", C);
          if (yield this._fallbackResolver.tryFetchUpdatedFallbackInfo(A.sdkKey, A.urlConfig, w, L)) {
            A.fallbackUrl = this._fallbackResolver.getActiveFallbackUrl(A.sdkKey, A.urlConfig);
          }
          if (!W || F > W || !f6Q.has(z?.status ?? 500)) {
            if ((Z = this._emitter) !== null && Z !== undefined) {
              Z.call(this, {
                name: "error",
                error: C,
                tag: j6Q.ErrorTag.NetworkError,
                requestArgs: A
              });
            }
            let T = `A networking error occurred during ${Y} request to ${H}.`;
            Ff.Log.error(T, w, C);
            if ((G = this._errorBoundary) !== null && G !== undefined) {
              G.attachErrorIfNoneExists(T);
            }
            return null;
          }
          yield d6Q(F);
          return this._sendRequest(Object.assign(Object.assign({}, A), {
            retries: W,
            attempt: F + 1
          }));
        }
      });
    }
    _isRateLimited(A) {
      let Q = Date.now();
      let Z = this._leakyBucket[A] ?? {
        count: 0,
        lastRequestTime: Q
      };
      let G = Q - Z.lastRequestTime;
      let Y = Math.floor(G * b6Q);
      Z.count = Math.max(0, Z.count - Y);
      if (Z.count >= Ff0) {
        return true;
      }
      Z.count += 1;
      Z.lastRequestTime = Q;
      this._leakyBucket[A] = Z;
      return false;
    }
    _getPopulatedURL(A) {
      return wl(this, undefined, undefined, function* () {
        let Q = A.fallbackUrl ?? A.urlConfig.getUrl();
        if (A.urlConfig.endpoint === G$.Endpoint._initialize || A.urlConfig.endpoint === G$.Endpoint._download_config_specs) {
          this._lastUsedInitUrl = Q;
        }
        let Z = Object.assign({
          [G$.NetworkParam.SdkKey]: A.sdkKey,
          [G$.NetworkParam.SdkType]: Wf0.SDKType._get(A.sdkKey),
          [G$.NetworkParam.SdkVersion]: Xf0.SDK_VERSION,
          [G$.NetworkParam.Time]: String(Date.now()),
          [G$.NetworkParam.SessionID]: Jf0.SessionID.get(A.sdkKey)
        }, A.params);
        let G = Object.keys(Z).map(Y => {
          return `${encodeURIComponent(Y)}=${encodeURIComponent(Z[Y])}`;
        }).join("&");
        return `${Q}${G ? `?${G}` : ""}`;
      });
    }
    _tryEncodeBody(A) {
      let Q = P6Q._getWindowSafe();
      let Z = A.body;
      if (!A.isStatsigEncodable || this._options.disableStatsigEncoding || typeof Z !== "string" || Gf0._getStatsigGlobalFlag("no-encode") != null || !Q?.btoa) {
        return;
      }
      try {
        A.body = Q.btoa(Z).split("").reverse().join("");
        A.params = Object.assign(Object.assign({}, A.params ?? {}), {
          [G$.NetworkParam.StatsigEncoded]: "1"
        });
      } catch (G) {
        Ff.Log.warn(`Request encoding failed for ${A.urlConfig.getUrl()}`, G);
      }
    }
    _tryToCompressBody(A) {
      return wl(this, undefined, undefined, function* () {
        let Q = A.body;
        if (!A.isCompressable || this._options.disableCompression || typeof Q !== "string" || T6Q.SDKFlags.get(A.sdkKey, "enable_log_event_compression") !== true || Gf0._getStatsigGlobalFlag("no-compress") != null || typeof CompressionStream === "undefined" || typeof TextEncoder === "undefined") {
          return;
        }
        try {
          let Z = new TextEncoder().encode(Q);
          let G = new CompressionStream("gzip");
          let Y = G.writable.getWriter();
          Y.write(Z).catch(Ff.Log.error);
          Y.close().catch(Ff.Log.error);
          let I = G.readable.getReader();
          let W = [];
          let J;
          while (!(J = yield I.read()).done) {
            W.push(J.value);
          }
          let X = W.reduce((K, H) => K + H.length, 0);
          let F = new Uint8Array(X);
          let V = 0;
          for (let K of W) {
            F.set(K, V);
            V += K.length;
          }
          A.body = F;
          A.params = Object.assign(Object.assign({}, A.params ?? {}), {
            [G$.NetworkParam.IsGzipped]: "1"
          });
        } catch (Z) {
          Ff.Log.warn(`Request compression failed for ${A.urlConfig.getUrl()}`, Z);
        }
      });
    }
    _getInternalRequestArgs(A, B) {
      let Q = this._fallbackResolver.getActiveFallbackUrl(B.sdkKey, B.urlConfig);
      let Z = Object.assign(Object.assign({}, B), {
        method: A,
        fallbackUrl: Q
      });
      if ("data" in B) {
        h6Q(Z, B.data);
      }
      return Z;
    }
  }