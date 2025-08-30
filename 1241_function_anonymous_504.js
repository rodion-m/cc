B9A => {
  Object.defineProperty(B9A, "__esModule", {
    value: true
  });
  B9A.mergeMapTo = undefined;
  var A9A = JN();
  var mnQ = g8();
  function dnQ(A, B, Q = Infinity) {
    if (mnQ.isFunction(B)) {
      return A9A.mergeMap(function () {
        return A;
      }, B, Q);
    }
    if (typeof B === "number") {
      Q = B;
    }
    return A9A.mergeMap(function () {
      return A;
    }, Q);
  }
  B9A.mergeMapTo = dnQ;
}