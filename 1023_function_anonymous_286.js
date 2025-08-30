an0 => {
  Object.defineProperty(an0, "__esModule", {
    value: true
  });
  var $PQ = X1("http");
  var wPQ = X1("url");
  var ln0 = j9();
  var tl = EA();
  var pn0 = "Spotlight";
  var qPQ = (A = {}) => {
    let B = {
      sidecarUrl: A.sidecarUrl || "http://localhost:8969/stream"
    };
    return {
      name: pn0,
      setupOnce() {},
      setup(Q) {
        if (typeof process === "object" && process.env) {
          tl.logger.warn("[Spotlight] It seems you're not in dev mode. Do you really want to have Spotlight enabled?");
        }
        LPQ(Q, B);
      }
    };
  };
  var in0 = ln0.defineIntegration(qPQ);
  var NPQ = ln0.convertIntegrationFnToClass(pn0, in0);
  function LPQ(A, B) {
    let Q = MPQ(B.sidecarUrl);
    if (!Q) {
      return;
    }
    let Z = 0;
    if (typeof A.on !== "function") {
      tl.logger.warn("[Spotlight] Cannot connect to spotlight due to missing method on SDK client (`client.on`)");
      return;
    }
    A.on("beforeEnvelope", G => {
      if (Z > 3) {
        tl.logger.warn("[Spotlight] Disabled Sentry -> Spotlight integration due to too many failed requests");
        return;
      }
      let Y = tl.serializeEnvelope(G);
      let W = nn0()({
        method: "POST",
        path: Q.pathname,
        hostname: Q.hostname,
        port: Q.port,
        headers: {
          "Content-Type": "application/x-sentry-envelope"
        }
      }, J => {
        J.on("data", () => {});
        J.on("end", () => {});
        J.setEncoding("utf8");
      });
      W.on("error", () => {
        Z++;
        tl.logger.warn("[Spotlight] Failed to send envelope to Spotlight Sidecar");
      });
      W.write(Y);
      W.end();
    });
  }
  function MPQ(A) {
    try {
      return new wPQ.URL(`${A}`);
    } catch (B) {
      tl.logger.warn(`[Spotlight] Invalid sidecar URL: ${A}`);
      return;
    }
  }
  function nn0() {
    let {
      request: A
    } = $PQ;
    if (OPQ(A)) {
      return A.__sentry_original__;
    }
    return A;
  }
  function OPQ(A) {
    return "__sentry_original__" in A;
  }
  an0.Spotlight = NPQ;
  an0.getNativeHttpRequest = nn0;
  an0.spotlightIntegration = in0;
}