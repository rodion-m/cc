zQA => {
  Object.defineProperty(zQA, "__esModule", {
    value: true
  });
  zQA.throwIfEmpty = undefined;
  var OiQ = oj();
  var RiQ = IB();
  var TiQ = WQ();
  function PiQ(A = SiQ) {
    return RiQ.operate(function (B, Q) {
      var Z = false;
      B.subscribe(TiQ.createOperatorSubscriber(Q, function (G) {
        Z = true;
        Q.next(G);
      }, function () {
        if (Z) {
          return Q.complete();
        } else {
          return Q.error(A());
        }
      }));
    });
  }
  zQA.throwIfEmpty = PiQ;
  function SiQ() {
    return new OiQ.EmptyError();
  }
}