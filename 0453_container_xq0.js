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