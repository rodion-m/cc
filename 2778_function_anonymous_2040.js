rMB => {
  Object.defineProperty(rMB, "__esModule", {
    value: true
  });
  rMB.FileWatcherCertificateProvider = undefined;
  var dY5 = X1("fs");
  var cY5 = I3();
  var lY5 = d6();
  var pY5 = X1("util");
  var iY5 = "certificate_provider";
  function lv1(A) {
    cY5.trace(lY5.LogVerbosity.DEBUG, iY5, A);
  }
  var iq0 = pY5.promisify(dY5.readFile);
  class sMB {
    constructor(A) {
      this.config = A;
      this.refreshTimer = null;
      this.fileResultPromise = null;
      this.latestCaUpdate = undefined;
      this.caListeners = new Set();
      this.latestIdentityUpdate = undefined;
      this.identityListeners = new Set();
      this.lastUpdateTime = null;
      if (A.certificateFile === undefined !== (A.privateKeyFile === undefined)) {
        throw new Error("certificateFile and privateKeyFile must be set or unset together");
      }
      if (A.certificateFile === undefined && A.caCertificateFile === undefined) {
        throw new Error("At least one of certificateFile and caCertificateFile must be set");
      }
      lv1("File watcher constructed with config " + JSON.stringify(A));
    }
    updateCertificates() {
      if (this.fileResultPromise) {
        return;
      }
      this.fileResultPromise = Promise.allSettled([this.config.certificateFile ? iq0(this.config.certificateFile) : Promise.reject(), this.config.privateKeyFile ? iq0(this.config.privateKeyFile) : Promise.reject(), this.config.caCertificateFile ? iq0(this.config.caCertificateFile) : Promise.reject()]);
      this.fileResultPromise.then(([A, B, Q]) => {
        if (!this.refreshTimer) {
          return;
        }
        lv1("File watcher read certificates certificate " + A.status + ", privateKey " + B.status + ", CA certificate " + Q.status);
        this.lastUpdateTime = new Date();
        this.fileResultPromise = null;
        if (A.status === "fulfilled" && B.status === "fulfilled") {
          this.latestIdentityUpdate = {
            certificate: A.value,
            privateKey: B.value
          };
        } else {
          this.latestIdentityUpdate = null;
        }
        if (Q.status === "fulfilled") {
          this.latestCaUpdate = {
            caCertificate: Q.value
          };
        } else {
          this.latestCaUpdate = null;
        }
        for (let Z of this.identityListeners) {
          Z(this.latestIdentityUpdate);
        }
        for (let Z of this.caListeners) {
          Z(this.latestCaUpdate);
        }
      });
      lv1("File watcher initiated certificate update");
    }
    maybeStartWatchingFiles() {
      if (!this.refreshTimer) {
        let A = this.lastUpdateTime ? new Date().getTime() - this.lastUpdateTime.getTime() : Infinity;
        if (A > this.config.refreshIntervalMs) {
          this.updateCertificates();
        }
        if (A > this.config.refreshIntervalMs * 2) {
          this.latestCaUpdate = undefined;
          this.latestIdentityUpdate = undefined;
        }
        this.refreshTimer = setInterval(() => this.updateCertificates(), this.config.refreshIntervalMs);
        lv1("File watcher started watching");
      }
    }
    maybeStopWatchingFiles() {
      if (this.caListeners.size === 0 && this.identityListeners.size === 0) {
        this.fileResultPromise = null;
        if (this.refreshTimer) {
          clearInterval(this.refreshTimer);
          this.refreshTimer = null;
        }
      }
    }
    addCaCertificateListener(A) {
      this.caListeners.add(A);
      this.maybeStartWatchingFiles();
      if (this.latestCaUpdate !== undefined) {
        process.nextTick(A, this.latestCaUpdate);
      }
    }
    removeCaCertificateListener(A) {
      this.caListeners.delete(A);
      this.maybeStopWatchingFiles();
    }
    addIdentityCertificateListener(A) {
      this.identityListeners.add(A);
      this.maybeStartWatchingFiles();
      if (this.latestIdentityUpdate !== undefined) {
        process.nextTick(A, this.latestIdentityUpdate);
      }
    }
    removeIdentityCertificateListener(A) {
      this.identityListeners.delete(A);
      this.maybeStopWatchingFiles();
    }
  }
  rMB.FileWatcherCertificateProvider = sMB;
}