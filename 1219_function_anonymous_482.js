JQA => {
  Object.defineProperty(JQA, "__esModule", {
    value: true
  });
  JQA.distinct = undefined;
  var ziQ = IB();
  var WQA = WQ();
  var DiQ = $J();
  var CiQ = J4();
  function UiQ(A, B) {
    return ziQ.operate(function (Q, Z) {
      var G = new Set();
      Q.subscribe(WQA.createOperatorSubscriber(Z, function (Y) {
        var I = A ? A(Y) : Y;
        if (!G.has(I)) {
          G.add(I);
          Z.next(Y);
        }
      }));
      if (B) {
        CiQ.innerFrom(B).subscribe(WQA.createOperatorSubscriber(Z, function () {
          return G.clear();
        }, DiQ.noop));
      }
    });
  }
  JQA.distinct = UiQ;
}