dAA => {
  Object.defineProperty(dAA, "__esModule", {
    value: true
  });
  dAA.concat = undefined;
  var HdQ = cB1();
  var zdQ = MK();
  var DdQ = wR();
  function CdQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    return HdQ.concatAll()(DdQ.from(A, zdQ.popScheduler(A)));
  }
  dAA.concat = CdQ;
}