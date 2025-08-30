class db0 {
    constructor(A) {
      this._fallbackInfo = null;
      this._errorBoundary = null;
      this._dnsQueryCooldowns = {};
      this._networkOverrideFunc = A.networkConfig?.networkOverrideFunc;
    }
    setErrorBoundary(A) {
      this._errorBoundary = A;
    }
    tryBumpExpiryTime(A, B) {
      let Z = this._fallbackInfo?.[B.endpoint];
      if (!Z) {
        return;
      }
      Z.expiryTime = Date.now() + ub0;
      Td1(A, Object.assign(Object.assign({}, this._fallbackInfo), {
        [B.endpoint]: Z
      }));
    }
    getActiveFallbackUrl(A, B) {
      let G = this._fallbackInfo;
      if (G == null) {
        G = D6Q(A) ?? {};
        this._fallbackInfo = G;
      }
      let Y = G[B.endpoint];
      if (!Y || Date.now() > (Y.expiryTime ?? 0)) {
        delete G[B.endpoint];
        this._fallbackInfo = G;
        Td1(A, this._fallbackInfo);
        return null;
      }
      if (Y.url) {
        return Y.url;
      }
      return null;
    }
    getFallbackFromProvided(A) {
      let B = mb0(A);
      if (B) {
        return A.replace(B, "");
      }
      return null;
    }
    tryFetchUpdatedFallbackInfo(A, B, Q, Z) {
      var Y;
      return gb0(this, undefined, undefined, function* () {
        try {
          if (!cb0(Q, Z)) {
            return false;
          }
          let W = B.customUrl == null && B.fallbackUrls == null ? yield this._tryFetchFallbackUrlsFromNetwork(B) : B.fallbackUrls;
          let J = this._pickNewFallbackUrl(this._fallbackInfo?.[B.endpoint], W);
          if (!J) {
            return false;
          }
          this._updateFallbackInfoWithNewUrl(A, B.endpoint, J);
          return true;
        } catch (I) {
          if ((Y = this._errorBoundary) !== null && Y !== undefined) {
            Y.logError("tryFetchUpdatedFallbackInfo", I);
          }
          return false;
        }
      });
    }
    _updateFallbackInfoWithNewUrl(A, B, Q) {
      let I = {
        url: Q,
        expiryTime: Date.now() + ub0,
        previous: []
      };
      let W = this._fallbackInfo?.[B];
      if (W) {
        I.previous.push(...W.previous);
      }
      if (I.previous.length > 10) {
        I.previous = [];
      }
      let J = this._fallbackInfo?.[B]?.url;
      if (J != null) {
        I.previous.push(J);
      }
      this._fallbackInfo = Object.assign(Object.assign({}, this._fallbackInfo), {
        [B]: I
      });
      Td1(A, this._fallbackInfo);
    }
    _tryFetchFallbackUrlsFromNetwork(A) {
      return gb0(this, undefined, undefined, function* () {
        let Q = this._dnsQueryCooldowns[A.endpoint];
        if (Q && Date.now() < Q) {
          return null;
        }
        this._dnsQueryCooldowns[A.endpoint] = Date.now() + z6Q;
        let Z = [];
        let G = yield V6Q._fetchTxtRecords(this._networkOverrideFunc ?? fetch);
        let Y = mb0(A.defaultUrl);
        for (let I of G) {
          if (!I.startsWith(A.endpointDnsKey + "=")) {
            continue;
          }
          let W = I.split("=");
          if (W.length > 1) {
            let J = W[1];
            if (J.endsWith("/")) {
              J = J.slice(0, -1);
            }
            Z.push(`https://${J}${Y}`);
          }
        }
        return Z;
      });
    }
    _pickNewFallbackUrl(A, B) {
      if (B == null) {
        return null;
      }
      let Z = new Set(A?.previous ?? []);
      let G = A?.url;
      let Y = null;
      for (let I of B) {
        let W = I.endsWith("/") ? I.slice(0, -1) : I;
        if (!Z.has(I) && W !== G) {
          Y = W;
          break;
        }
      }
      return Y;
    }
  }