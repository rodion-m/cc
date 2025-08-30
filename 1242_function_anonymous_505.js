Z9A => {
  Object.defineProperty(Z9A, "__esModule", {
    value: true
  });
  Z9A.mergeScan = undefined;
  var cnQ = IB();
  var lnQ = pK1();
  function pnQ(A, B, Q = Infinity) {
    return cnQ.operate(function (Z, G) {
      var Y = B;
      return lnQ.mergeInternals(Z, G, function (I, W) {
        return A(Y, I, W);
      }, Q, function (I) {
        Y = I;
      }, false, undefined, function () {
        return Y = null;
      });
    });
  }
  Z9A.mergeScan = pnQ;
}