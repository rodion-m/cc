jQA => {
  Object.defineProperty(jQA, "__esModule", {
    value: true
  });
  jQA.expand = undefined;
  var siQ = IB();
  var riQ = pK1();
  function oiQ(A, B = Infinity, Q) {
    B = (B || 0) < 1 ? Infinity : B;
    return siQ.operate(function (Z, G) {
      return riQ.mergeInternals(Z, G, A, B, undefined, true, Q);
    });
  }
  jQA.expand = oiQ;
}