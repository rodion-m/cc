Dp0 => {
  Object.defineProperty(Dp0, "__esModule", {
    value: true
  });
  var gNQ = eH();
  var uNQ = pl();
  var mNQ = TV1();
  var dNQ = jV1();
  var cNQ = il();
  var lNQ = Lf();
  var pNQ = nl();
  var zp0 = {};
  var iNQ = A => {
    let B = dNQ.getVisibilityWatcher();
    let Q = cNQ.initMetric("LCP");
    let Z;
    let G = I => {
      let W = I[I.length - 1];
      if (W) {
        let J = Math.max(W.startTime - mNQ.getActivationStart(), 0);
        if (J < B.firstHiddenTime) {
          Q.value = J;
          Q.entries = [W];
          Z();
        }
      }
    };
    let Y = lNQ.observe("largest-contentful-paint", G);
    if (Y) {
      Z = uNQ.bindReporter(A, Q);
      let I = () => {
        if (!zp0[Q.id]) {
          G(Y.takeRecords());
          Y.disconnect();
          zp0[Q.id] = true;
          Z(true);
        }
      };
      ["keydown", "click"].forEach(W => {
        if (gNQ.WINDOW.document) {
          addEventListener(W, I, {
            once: true,
            capture: true
          });
        }
      });
      pNQ.onHidden(I, true);
      return I;
    }
    return;
  };
  Dp0.onLCP = iNQ;
}