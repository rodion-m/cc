X4A => {
  Object.defineProperty(X4A, "__esModule", {
    value: true
  });
  X4A.startWith = undefined;
  var J4A = lB1();
  var dsQ = MK();
  var csQ = IB();
  function lsQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    var Q = dsQ.popScheduler(A);
    return csQ.operate(function (Z, G) {
      (Q ? J4A.concat(A, Z, Q) : J4A.concat(A, Z)).subscribe(G);
    });
  }
  X4A.startWith = lsQ;
}