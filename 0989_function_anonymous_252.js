Up0 => {
  Object.defineProperty(Up0, "__esModule", {
    value: true
  });
  var rl1 = eH();
  var aNQ = pl();
  var sNQ = TV1();
  var rNQ = XB1();
  var oNQ = il();
  var ol1 = A => {
    if (!rl1.WINDOW.document) {
      return;
    }
    if (rl1.WINDOW.document.prerendering) {
      addEventListener("prerenderingchange", () => ol1(A), true);
    } else if (rl1.WINDOW.document.readyState !== "complete") {
      addEventListener("load", () => ol1(A), true);
    } else {
      setTimeout(A, 0);
    }
  };
  var tNQ = (A, B) => {
    B = B || {};
    let Q = oNQ.initMetric("TTFB");
    let Z = aNQ.bindReporter(A, Q, B.reportAllChanges);
    ol1(() => {
      let G = rNQ.getNavigationEntry();
      if (G) {
        Q.value = Math.max(G.responseStart - sNQ.getActivationStart(), 0);
        if (Q.value < 0 || Q.value > performance.now()) {
          return;
        }
        Q.entries = [G];
        Z(true);
      }
    });
  };
  Up0.onTTFB = tNQ;
}