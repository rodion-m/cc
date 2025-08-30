class tq0 {
    constructor(A, B, Q) {
      this.listener = B;
      this.endpoints = [];
      this.error = null;
      this.hasReturnedResult = false;
      FOB("Resolver constructed for target " + XOB.uriToString(A));
      let G = [];
      if (A.scheme !== rq0 && A.scheme !== oq0) {
        this.error = {
          code: iv1.Status.UNAVAILABLE,
          details: `Unrecognized scheme ${A.scheme} in IP resolver`,
          metadata: new sq0.Metadata()
        };
        return;
      }
      let Y = A.path.split(",");
      for (let I of Y) {
        let W = XOB.splitHostPort(I);
        if (W === null) {
          this.error = {
            code: iv1.Status.UNAVAILABLE,
            details: `Failed to parse ${A.scheme} address ${I}`,
            metadata: new sq0.Metadata()
          };
          return;
        }
        if (A.scheme === rq0 && !WOB.isIPv4(W.host) || A.scheme === oq0 && !WOB.isIPv6(W.host)) {
          this.error = {
            code: iv1.Status.UNAVAILABLE,
            details: `Failed to parse ${A.scheme} address ${I}`,
            metadata: new sq0.Metadata()
          };
          return;
        }
        G.push({
          host: W.host,
          port: W.port ?? XI5
        });
      }
      this.endpoints = G.map(I => ({
        addresses: [I]
      }));
      FOB("Parsed " + A.scheme + " address list " + G);
    }
    updateResolution() {
      if (!this.hasReturnedResult) {
        this.hasReturnedResult = true;
        process.nextTick(() => {
          if (this.error) {
            this.listener.onError(this.error);
          } else {
            this.listener.onSuccessfulResolution(this.endpoints, null, null, null, {});
          }
        });
      }
    }
    destroy() {
      this.hasReturnedResult = false;
    }
    static getDefaultAuthority(A) {
      return A.path.split(",")[0];
    }
  }