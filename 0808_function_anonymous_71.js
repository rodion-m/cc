fv0 => {
  Object.defineProperty(fv0, "__esModule", {
    value: true
  });
  fv0._getCurrentPageUrlSafe = fv0._addDocumentEventListenerSafe = fv0._addWindowEventListenerSafe = fv0._isServerEnv = fv0._getDocumentSafe = fv0._getWindowSafe = undefined;
  var a9Q = () => {
    if (typeof window !== "undefined") {
      return window;
    } else {
      return null;
    }
  };
  fv0._getWindowSafe = a9Q;
  var s9Q = () => {
    let B = fv0._getWindowSafe();
    return B?.document ?? null;
  };
  fv0._getDocumentSafe = s9Q;
  var r9Q = () => {
    if (fv0._getDocumentSafe() !== null) {
      return false;
    }
    let A = typeof process !== "undefined" && process.versions != null && process.versions.node != null;
    return typeof EdgeRuntime === "string" || A;
  };
  fv0._isServerEnv = r9Q;
  var o9Q = (A, B) => {
    let Q = fv0._getWindowSafe();
    if (typeof Q?.addEventListener === "function") {
      Q.addEventListener(A, B);
    }
  };
  fv0._addWindowEventListenerSafe = o9Q;
  var t9Q = (A, B) => {
    let Q = fv0._getDocumentSafe();
    if (typeof Q?.addEventListener === "function") {
      Q.addEventListener(A, B);
    }
  };
  fv0._addDocumentEventListenerSafe = t9Q;
  var e9Q = () => {
    var A;
    try {
      if ((A = fv0._getWindowSafe()) === null || A === undefined) {
        return undefined;
      } else {
        return A.location.href.split(/[?#]/)[0];
      }
    } catch (B) {
      return;
    }
  };
  fv0._getCurrentPageUrlSafe = e9Q;
}