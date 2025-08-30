Zp0 => {
  Object.defineProperty(Zp0, "__esModule", {
    value: true
  });
  var $NQ = pl();
  var wNQ = jV1();
  var qNQ = il();
  var NNQ = Lf();
  var LNQ = nl();
  var MNQ = A => {
    let B = wNQ.getVisibilityWatcher();
    let Q = qNQ.initMetric("FID");
    let Z;
    let G = W => {
      if (W.startTime < B.firstHiddenTime) {
        Q.value = W.processingStart - W.startTime;
        Q.entries.push(W);
        Z(true);
      }
    };
    let Y = W => {
      W.forEach(G);
    };
    let I = NNQ.observe("first-input", Y);
    Z = $NQ.bindReporter(A, Q);
    if (I) {
      LNQ.onHidden(() => {
        Y(I.takeRecords());
        I.disconnect();
      }, true);
    }
  };
  Zp0.onFID = MNQ;
}