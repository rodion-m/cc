rQA => {
  Object.defineProperty(rQA, "__esModule", {
    value: true
  });
  rQA.max = undefined;
  var fnQ = mf();
  var hnQ = g8();
  function gnQ(A) {
    return fnQ.reduce(hnQ.isFunction(A) ? function (B, Q) {
      if (A(B, Q) > 0) {
        return B;
      } else {
        return Q;
      }
    } : function (B, Q) {
      if (B > Q) {
        return B;
      } else {
        return Q;
      }
    });
  }
  rQA.max = gnQ;
}