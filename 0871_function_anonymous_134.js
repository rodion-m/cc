eh0 => {
  Object.defineProperty(eh0, "__esModule", {
    value: true
  });
  var YZQ = bX();
  var qF1 = YZQ.getGlobalObject();
  function IZQ() {
    let A = qF1.chrome;
    let B = A && A.app && A.app.runtime;
    let Q = "history" in qF1 && !!qF1.history.pushState && !!qF1.history.replaceState;
    return !B && Q;
  }
  eh0.supportsHistory = IZQ;
}