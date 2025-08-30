ih0 => {
  Object.defineProperty(ih0, "__esModule", {
    value: true
  });
  var j3Q = mq();
  var y3Q = Y$();
  var k3Q = bX();
  var EF1 = k3Q.getGlobalObject();
  function _3Q() {
    try {
      new ErrorEvent("");
      return true;
    } catch (A) {
      return false;
    }
  }
  function x3Q() {
    try {
      new DOMError("");
      return true;
    } catch (A) {
      return false;
    }
  }
  function v3Q() {
    try {
      new DOMException("");
      return true;
    } catch (A) {
      return false;
    }
  }
  function Yc1() {
    if (!("fetch" in EF1)) {
      return false;
    }
    try {
      new Request("http://www.example.com");
      return true;
    } catch (A) {
      return false;
    }
  }
  function Gc1(A) {
    return A && /^function fetch\(\)\s+\{\s+\[native code\]\s+\}$/.test(A.toString());
  }
  function b3Q() {
    if (typeof EdgeRuntime === "string") {
      return true;
    }
    if (!Yc1()) {
      return false;
    }
    if (Gc1(EF1.fetch)) {
      return true;
    }
    let A = false;
    let B = EF1.document;
    if (B && typeof B.createElement === "function") {
      try {
        let Q = B.createElement("iframe");
        Q.hidden = true;
        B.head.appendChild(Q);
        if (Q.contentWindow && Q.contentWindow.fetch) {
          A = Gc1(Q.contentWindow.fetch);
        }
        B.head.removeChild(Q);
      } catch (Q) {
        if (j3Q.DEBUG_BUILD) {
          y3Q.logger.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ", Q);
        }
      }
    }
    return A;
  }
  function f3Q() {
    return "ReportingObserver" in EF1;
  }
  function h3Q() {
    if (!Yc1()) {
      return false;
    }
    try {
      new Request("_", {
        referrerPolicy: "origin"
      });
      return true;
    } catch (A) {
      return false;
    }
  }
  ih0.isNativeFetch = Gc1;
  ih0.supportsDOMError = x3Q;
  ih0.supportsDOMException = v3Q;
  ih0.supportsErrorEvent = _3Q;
  ih0.supportsFetch = Yc1;
  ih0.supportsNativeFetch = b3Q;
  ih0.supportsReferrerPolicy = h3Q;
  ih0.supportsReportingObserver = f3Q;
}