class S11 {
    constructor(A, B) {
      this.serverConstructorOptions = A;
      this.watchers = new Set();
      this.latestContextOptions = null;
      this.latestContextOptions = B ?? null;
    }
    _addWatcher(A) {
      this.watchers.add(A);
    }
    _removeWatcher(A) {
      this.watchers.delete(A);
    }
    getWatcherCount() {
      return this.watchers.size;
    }
    updateSecureContextOptions(A) {
      this.latestContextOptions = A;
      for (let B of this.watchers) {
        B(this.latestContextOptions);
      }
    }
    _isSecure() {
      return this.serverConstructorOptions !== null;
    }
    _getSecureContextOptions() {
      return this.latestContextOptions;
    }
    _getConstructorOptions() {
      return this.serverConstructorOptions;
    }
    _getInterceptors() {
      return [];
    }
    static createInsecure() {
      return new kq0();
    }
    static createSsl(A, B, Q = false) {
      if (A !== null && !Buffer.isBuffer(A)) {
        throw new TypeError("rootCerts must be null or a Buffer");
      }
      if (!Array.isArray(B)) {
        throw new TypeError("keyCertPairs must be an array");
      }
      if (typeof Q !== "boolean") {
        throw new TypeError("checkClientCertificate must be a boolean");
      }
      let G = [];
      let Y = [];
      for (let I = 0; I < B.length; I++) {
        let W = B[I];
        if (W === null || typeof W !== "object") {
          throw new TypeError(`keyCertPair[${I}] must be an object`);
        }
        if (!Buffer.isBuffer(W.private_key)) {
          throw new TypeError(`keyCertPair[${I}].private_key must be a Buffer`);
        }
        if (!Buffer.isBuffer(W.cert_chain)) {
          throw new TypeError(`keyCertPair[${I}].cert_chain must be a Buffer`);
        }
        G.push(W.cert_chain);
        Y.push(W.private_key);
      }
      return new _q0({
        requestCert: Q,
        ciphers: yq0.CIPHER_SUITES
      }, {
        ca: A ?? yq0.getDefaultRootsData() ?? undefined,
        cert: G,
        key: Y
      });
    }
  }