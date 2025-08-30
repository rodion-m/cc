I9A => {
  Object.defineProperty(I9A, "__esModule", {
    value: true
  });
  I9A.min = undefined;
  var QaQ = mf();
  var ZaQ = g8();
  function GaQ(A) {
    return QaQ.reduce(ZaQ.isFunction(A) ? function (B, Q) {
      if (A(B, Q) < 0) {
        return B;
      } else {
        return Q;
      }
    } : function (B, Q) {
      if (B < Q) {
        return B;
      } else {
        return Q;
      }
    });
  }
  I9A.min = GaQ;
}