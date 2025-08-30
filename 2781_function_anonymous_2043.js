VOB => {
  Object.defineProperty(VOB, "__esModule", {
    value: true
  });
  VOB.setup = FI5;
  var WOB = X1("net");
  var iv1 = d6();
  var sq0 = CF();
  var JOB = yM();
  var XOB = KH();
  var WI5 = I3();
  var JI5 = "ip_resolver";
  function FOB(A) {
    WI5.trace(iv1.LogVerbosity.DEBUG, JI5, A);
  }
  var rq0 = "ipv4";
  var oq0 = "ipv6";
  var XI5 = 443;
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
  function FI5() {
    JOB.registerResolver(rq0, tq0);
    JOB.registerResolver(oq0, tq0);
  }
}