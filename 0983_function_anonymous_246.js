Ap0 => {
  Object.defineProperty(Ap0, "__esModule", {
    value: true
  });
  var JNQ = pl();
  var XNQ = il();
  var FNQ = Lf();
  var VNQ = nl();
  var KNQ = (A, B = {}) => {
    let Q = XNQ.initMetric("CLS", 0);
    let Z;
    let G = 0;
    let Y = [];
    let I = J => {
      J.forEach(X => {
        if (!X.hadRecentInput) {
          let F = Y[0];
          let V = Y[Y.length - 1];
          if (G && Y.length !== 0 && X.startTime - V.startTime < 1000 && X.startTime - F.startTime < 5000) {
            G += X.value;
            Y.push(X);
          } else {
            G = X.value;
            Y = [X];
          }
          if (G > Q.value) {
            Q.value = G;
            Q.entries = Y;
            if (Z) {
              Z();
            }
          }
        }
      });
    };
    let W = FNQ.observe("layout-shift", I);
    if (W) {
      Z = JNQ.bindReporter(A, Q, B.reportAllChanges);
      let J = () => {
        I(W.takeRecords());
        Z(true);
      };
      VNQ.onHidden(J);
      return J;
    }
    return;
  };
  Ap0.onCLS = KNQ;
}