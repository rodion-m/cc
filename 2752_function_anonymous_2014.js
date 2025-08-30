uNB => {
  Object.defineProperty(uNB, "__esModule", {
    value: true
  });
  uNB.DEFAULT_PORT = undefined;
  uNB.setup = n35;
  var bNB = yM();
  var Iq0 = X1("dns");
  var m35 = Aw0();
  var Wq0 = d6();
  var Jq0 = CF();
  var d35 = I3();
  var c35 = d6();
  var Xv = KH();
  var fNB = X1("net");
  var l35 = dG1();
  var hNB = vNB();
  var p35 = "dns_resolver";
  function mM(A) {
    d35.trace(c35.LogVerbosity.DEBUG, p35, A);
  }
  uNB.DEFAULT_PORT = 443;
  var i35 = 30000;
  class gNB {
    constructor(A, B, Q) {
      this.target = A;
      this.listener = B;
      this.pendingLookupPromise = null;
      this.pendingTxtPromise = null;
      this.latestLookupResult = null;
      this.latestServiceConfig = null;
      this.latestServiceConfigError = null;
      this.continueResolving = false;
      this.isNextResolutionTimerRunning = false;
      this.isServiceConfigEnabled = true;
      this.returnedIpResult = false;
      this.alternativeResolver = new Iq0.promises.Resolver();
      mM("Resolver constructed for target " + Xv.uriToString(A));
      if (A.authority) {
        this.alternativeResolver.setServers([A.authority]);
      }
      let I = Xv.splitHostPort(A.path);
      if (I === null) {
        this.ipResult = null;
        this.dnsHostname = null;
        this.port = null;
      } else if (fNB.isIPv4(I.host) || fNB.isIPv6(I.host)) {
        this.ipResult = [{
          addresses: [{
            host: I.host,
            port: I.port ?? uNB.DEFAULT_PORT
          }]
        }];
        this.dnsHostname = null;
        this.port = null;
      } else {
        this.ipResult = null;
        this.dnsHostname = I.host;
        this.port = I.port ?? uNB.DEFAULT_PORT;
      }
      this.percentage = Math.random() * 100;
      if (Q["grpc.service_config_disable_resolution"] === 1) {
        this.isServiceConfigEnabled = false;
      }
      this.defaultResolutionError = {
        code: Wq0.Status.UNAVAILABLE,
        details: `Name resolution failed for target ${Xv.uriToString(this.target)}`,
        metadata: new Jq0.Metadata()
      };
      let W = {
        initialDelay: Q["grpc.initial_reconnect_backoff_ms"],
        maxDelay: Q["grpc.max_reconnect_backoff_ms"]
      };
      this.backoff = new l35.BackoffTimeout(() => {
        if (this.continueResolving) {
          this.startResolutionWithBackoff();
        }
      }, W);
      this.backoff.unref();
      this.minTimeBetweenResolutionsMs = Q["grpc.dns_min_time_between_resolutions_ms"] ?? i35;
      this.nextResolutionTimer = setTimeout(() => {}, 0);
      clearTimeout(this.nextResolutionTimer);
    }
    startResolution() {
      if (this.ipResult !== null) {
        if (!this.returnedIpResult) {
          mM("Returning IP address for target " + Xv.uriToString(this.target));
          setImmediate(() => {
            this.listener.onSuccessfulResolution(this.ipResult, null, null, null, {});
          });
          this.returnedIpResult = true;
        }
        this.backoff.stop();
        this.backoff.reset();
        this.stopNextResolutionTimer();
        return;
      }
      if (this.dnsHostname === null) {
        mM("Failed to parse DNS address " + Xv.uriToString(this.target));
        setImmediate(() => {
          this.listener.onError({
            code: Wq0.Status.UNAVAILABLE,
            details: `Failed to parse DNS address ${Xv.uriToString(this.target)}`,
            metadata: new Jq0.Metadata()
          });
        });
        this.stopNextResolutionTimer();
      } else {
        if (this.pendingLookupPromise !== null) {
          return;
        }
        mM("Looking up DNS hostname " + this.dnsHostname);
        this.latestLookupResult = null;
        let A = this.dnsHostname;
        this.pendingLookupPromise = this.lookup(A);
        this.pendingLookupPromise.then(B => {
          if (this.pendingLookupPromise === null) {
            return;
          }
          this.pendingLookupPromise = null;
          this.backoff.reset();
          this.backoff.stop();
          this.latestLookupResult = B.map(Z => ({
            addresses: [Z]
          }));
          let Q = "[" + B.map(Z => Z.host + ":" + Z.port).join(",") + "]";
          mM("Resolved addresses for target " + Xv.uriToString(this.target) + ": " + Q);
          if (this.latestLookupResult.length === 0) {
            this.listener.onError(this.defaultResolutionError);
            return;
          }
          this.listener.onSuccessfulResolution(this.latestLookupResult, this.latestServiceConfig, this.latestServiceConfigError, null, {});
        }, B => {
          if (this.pendingLookupPromise === null) {
            return;
          }
          mM("Resolution error for target " + Xv.uriToString(this.target) + ": " + B.message);
          this.pendingLookupPromise = null;
          this.stopNextResolutionTimer();
          this.listener.onError(this.defaultResolutionError);
        });
        if (this.isServiceConfigEnabled && this.pendingTxtPromise === null) {
          this.pendingTxtPromise = this.resolveTxt(A);
          this.pendingTxtPromise.then(B => {
            if (this.pendingTxtPromise === null) {
              return;
            }
            this.pendingTxtPromise = null;
            try {
              this.latestServiceConfig = m35.extractAndSelectServiceConfig(B, this.percentage);
            } catch (Q) {
              this.latestServiceConfigError = {
                code: Wq0.Status.UNAVAILABLE,
                details: `Parsing service config failed with error ${Q.message}`,
                metadata: new Jq0.Metadata()
              };
            }
            if (this.latestLookupResult !== null) {
              this.listener.onSuccessfulResolution(this.latestLookupResult, this.latestServiceConfig, this.latestServiceConfigError, null, {});
            }
          }, B => {});
        }
      }
    }
    async lookup(A) {
      if (hNB.GRPC_NODE_USE_ALTERNATIVE_RESOLVER) {
        mM("Using alternative DNS resolver.");
        let Q = await Promise.allSettled([this.alternativeResolver.resolve4(A), this.alternativeResolver.resolve6(A)]);
        if (Q.every(Z => Z.status === "rejected")) {
          throw new Error(Q[0].reason);
        }
        return Q.reduce((Z, G) => {
          if (G.status === "fulfilled") {
            return [...Z, ...G.value];
          } else {
            return Z;
          }
        }, []).map(Z => ({
          host: Z,
          port: +this.port
        }));
      }
      return (await Iq0.promises.lookup(A, {
        all: true
      })).map(Q => ({
        host: Q.address,
        port: +this.port
      }));
    }
    async resolveTxt(A) {
      if (hNB.GRPC_NODE_USE_ALTERNATIVE_RESOLVER) {
        mM("Using alternative DNS resolver.");
        return this.alternativeResolver.resolveTxt(A);
      }
      return Iq0.promises.resolveTxt(A);
    }
    startNextResolutionTimer() {
      var A;
      var B;
      clearTimeout(this.nextResolutionTimer);
      this.nextResolutionTimer = setTimeout(() => {
        this.stopNextResolutionTimer();
        if (this.continueResolving) {
          this.startResolutionWithBackoff();
        }
      }, this.minTimeBetweenResolutionsMs);
      if ((B = (A = this.nextResolutionTimer).unref) !== null && B !== undefined) {
        B.call(A);
      }
      this.isNextResolutionTimerRunning = true;
    }
    stopNextResolutionTimer() {
      clearTimeout(this.nextResolutionTimer);
      this.isNextResolutionTimerRunning = false;
    }
    startResolutionWithBackoff() {
      if (this.pendingLookupPromise === null) {
        this.continueResolving = false;
        this.backoff.runOnce();
        this.startNextResolutionTimer();
        this.startResolution();
      }
    }
    updateResolution() {
      if (this.pendingLookupPromise === null) {
        if (this.isNextResolutionTimerRunning || this.backoff.isRunning()) {
          if (this.isNextResolutionTimerRunning) {
            mM("resolution update delayed by \"min time between resolutions\" rate limit");
          } else {
            mM("resolution update delayed by backoff timer until " + this.backoff.getEndTime().toISOString());
          }
          this.continueResolving = true;
        } else {
          this.startResolutionWithBackoff();
        }
      }
    }
    destroy() {
      this.continueResolving = false;
      this.backoff.reset();
      this.backoff.stop();
      this.stopNextResolutionTimer();
      this.pendingLookupPromise = null;
      this.pendingTxtPromise = null;
      this.latestLookupResult = null;
      this.latestServiceConfig = null;
      this.latestServiceConfigError = null;
      this.returnedIpResult = false;
    }
    static getDefaultAuthority(A) {
      return A.path;
    }
  }
  function n35() {
    bNB.registerResolver("dns", gNB);
    bNB.registerDefaultScheme("dns");
  }
}