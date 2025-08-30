class hG1 extends F11 {
    constructor(A, B, Q) {
      super();
      this.caCertificateProvider = A;
      this.identityCertificateProvider = B;
      this.verifyOptions = Q;
      this.refcount = 0;
      this.latestCaUpdate = undefined;
      this.latestIdentityUpdate = undefined;
      this.caCertificateUpdateListener = this.handleCaCertificateUpdate.bind(this);
      this.identityCertificateUpdateListener = this.handleIdentityCertitificateUpdate.bind(this);
      this.secureContextWatchers = [];
    }
    _isSecure() {
      return true;
    }
    _equals(A) {
      if (this === A) {
        return true;
      }
      if (A instanceof hG1) {
        return this.caCertificateProvider === A.caCertificateProvider && this.identityCertificateProvider === A.identityCertificateProvider && this.verifyOptions?.checkServerIdentity === A.verifyOptions?.checkServerIdentity;
      } else {
        return false;
      }
    }
    ref() {
      var A;
      if (this.refcount === 0) {
        this.caCertificateProvider.addCaCertificateListener(this.caCertificateUpdateListener);
        if ((A = this.identityCertificateProvider) !== null && A !== undefined) {
          A.addIdentityCertificateListener(this.identityCertificateUpdateListener);
        }
      }
      this.refcount += 1;
    }
    unref() {
      var A;
      this.refcount -= 1;
      if (this.refcount === 0) {
        this.caCertificateProvider.removeCaCertificateListener(this.caCertificateUpdateListener);
        if ((A = this.identityCertificateProvider) !== null && A !== undefined) {
          A.removeIdentityCertificateListener(this.identityCertificateUpdateListener);
        }
      }
    }
    _createSecureConnector(A, B, Q) {
      this.ref();
      return new hG1.SecureConnectorImpl(this, A, B, Q ?? mx1.CallCredentials.createEmpty());
    }
    maybeUpdateWatchers() {
      if (this.hasReceivedUpdates()) {
        for (let A of this.secureContextWatchers) {
          A(this.getLatestSecureContext());
        }
        this.secureContextWatchers = [];
      }
    }
    handleCaCertificateUpdate(A) {
      this.latestCaUpdate = A;
      this.maybeUpdateWatchers();
    }
    handleIdentityCertitificateUpdate(A) {
      this.latestIdentityUpdate = A;
      this.maybeUpdateWatchers();
    }
    hasReceivedUpdates() {
      if (this.latestCaUpdate === undefined) {
        return false;
      }
      if (this.identityCertificateProvider && this.latestIdentityUpdate === undefined) {
        return false;
      }
      return true;
    }
    getSecureContext() {
      if (this.hasReceivedUpdates()) {
        return Promise.resolve(this.getLatestSecureContext());
      } else {
        return new Promise(A => {
          this.secureContextWatchers.push(A);
        });
      }
    }
    getLatestSecureContext() {
      if (!this.latestCaUpdate) {
        return null;
      }
      if (this.identityCertificateProvider !== null && !this.latestIdentityUpdate) {
        return null;
      }
      try {
        return gG1.createSecureContext({
          ca: this.latestCaUpdate.caCertificate,
          key: this.latestIdentityUpdate?.privateKey,
          cert: this.latestIdentityUpdate?.certificate,
          ciphers: t$0.CIPHER_SUITES
        });
      } catch (Q) {
        T45.log(P45.LogVerbosity.ERROR, "Failed to createSecureContext with error " + Q.message);
        return null;
      }
    }
  }