KMB => {
  Object.defineProperty(KMB, "__esModule", {
    value: true
  });
  KMB.ServerCredentials = undefined;
  KMB.createCertificateProviderServerCredentials = nG5;
  KMB.createServerCredentialsWithInterceptors = aG5;
  var yq0 = a$0();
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
  KMB.ServerCredentials = S11;
  class kq0 extends S11 {
    constructor() {
      super(null);
    }
    _getSettings() {
      return null;
    }
    _equals(A) {
      return A instanceof kq0;
    }
  }
  class _q0 extends S11 {
    constructor(A, B) {
      super(A, B);
      this.options = Object.assign(Object.assign({}, A), B);
    }
    _equals(A) {
      if (this === A) {
        return true;
      }
      if (!(A instanceof _q0)) {
        return false;
      }
      if (Buffer.isBuffer(this.options.ca) && Buffer.isBuffer(A.options.ca)) {
        if (!this.options.ca.equals(A.options.ca)) {
          return false;
        }
      } else if (this.options.ca !== A.options.ca) {
        return false;
      }
      if (Array.isArray(this.options.cert) && Array.isArray(A.options.cert)) {
        if (this.options.cert.length !== A.options.cert.length) {
          return false;
        }
        for (let B = 0; B < this.options.cert.length; B++) {
          let Q = this.options.cert[B];
          let Z = A.options.cert[B];
          if (Buffer.isBuffer(Q) && Buffer.isBuffer(Z)) {
            if (!Q.equals(Z)) {
              return false;
            }
          } else if (Q !== Z) {
            return false;
          }
        }
      } else if (this.options.cert !== A.options.cert) {
        return false;
      }
      if (Array.isArray(this.options.key) && Array.isArray(A.options.key)) {
        if (this.options.key.length !== A.options.key.length) {
          return false;
        }
        for (let B = 0; B < this.options.key.length; B++) {
          let Q = this.options.key[B];
          let Z = A.options.key[B];
          if (Buffer.isBuffer(Q) && Buffer.isBuffer(Z)) {
            if (!Q.equals(Z)) {
              return false;
            }
          } else if (Q !== Z) {
            return false;
          }
        }
      } else if (this.options.key !== A.options.key) {
        return false;
      }
      if (this.options.requestCert !== A.options.requestCert) {
        return false;
      }
      return true;
    }
  }
  class xq0 extends S11 {
    constructor(A, B, Q) {
      super({
        requestCert: B !== null,
        rejectUnauthorized: Q,
        ciphers: yq0.CIPHER_SUITES
      });
      this.identityCertificateProvider = A;
      this.caCertificateProvider = B;
      this.requireClientCertificate = Q;
      this.latestCaUpdate = null;
      this.latestIdentityUpdate = null;
      this.caCertificateUpdateListener = this.handleCaCertificateUpdate.bind(this);
      this.identityCertificateUpdateListener = this.handleIdentityCertitificateUpdate.bind(this);
    }
    _addWatcher(A) {
      var B;
      if (this.getWatcherCount() === 0) {
        if ((B = this.caCertificateProvider) !== null && B !== undefined) {
          B.addCaCertificateListener(this.caCertificateUpdateListener);
        }
        this.identityCertificateProvider.addIdentityCertificateListener(this.identityCertificateUpdateListener);
      }
      super._addWatcher(A);
    }
    _removeWatcher(A) {
      var B;
      super._removeWatcher(A);
      if (this.getWatcherCount() === 0) {
        if ((B = this.caCertificateProvider) !== null && B !== undefined) {
          B.removeCaCertificateListener(this.caCertificateUpdateListener);
        }
        this.identityCertificateProvider.removeIdentityCertificateListener(this.identityCertificateUpdateListener);
      }
    }
    _equals(A) {
      if (this === A) {
        return true;
      }
      if (!(A instanceof xq0)) {
        return false;
      }
      return this.caCertificateProvider === A.caCertificateProvider && this.identityCertificateProvider === A.identityCertificateProvider && this.requireClientCertificate === A.requireClientCertificate;
    }
    calculateSecureContextOptions() {
      if (this.latestIdentityUpdate === null) {
        return null;
      }
      if (this.caCertificateProvider !== null && this.latestCaUpdate === null) {
        return null;
      }
      return {
        ca: this.latestCaUpdate?.caCertificate,
        cert: [this.latestIdentityUpdate.certificate],
        key: [this.latestIdentityUpdate.privateKey]
      };
    }
    finalizeUpdate() {
      let A = this.calculateSecureContextOptions();
      this.updateSecureContextOptions(A);
    }
    handleCaCertificateUpdate(A) {
      this.latestCaUpdate = A;
      this.finalizeUpdate();
    }
    handleIdentityCertitificateUpdate(A) {
      this.latestIdentityUpdate = A;
      this.finalizeUpdate();
    }
  }
  function nG5(A, B, Q) {
    return new xq0(A, B, Q);
  }
  class vq0 extends S11 {
    constructor(A, B) {
      super({});
      this.childCredentials = A;
      this.interceptors = B;
    }
    _isSecure() {
      return this.childCredentials._isSecure();
    }
    _equals(A) {
      if (!(A instanceof vq0)) {
        return false;
      }
      if (!this.childCredentials._equals(A.childCredentials)) {
        return false;
      }
      if (this.interceptors.length !== A.interceptors.length) {
        return false;
      }
      for (let B = 0; B < this.interceptors.length; B++) {
        if (this.interceptors[B] !== A.interceptors[B]) {
          return false;
        }
      }
      return true;
    }
    _getInterceptors() {
      return this.interceptors;
    }
    _addWatcher(A) {
      this.childCredentials._addWatcher(A);
    }
    _removeWatcher(A) {
      this.childCredentials._removeWatcher(A);
    }
    _getConstructorOptions() {
      return this.childCredentials._getConstructorOptions();
    }
    _getSecureContextOptions() {
      return this.childCredentials._getSecureContextOptions();
    }
  }
  function aG5(A, B) {
    return new vq0(A, B);
  }
}