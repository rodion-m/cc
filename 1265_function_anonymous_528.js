o9A => {
  Object.defineProperty(o9A, "__esModule", {
    value: true
  });
  o9A.single = undefined;
  var LsQ = oj();
  var MsQ = Jn1();
  var OsQ = Wn1();
  var RsQ = IB();
  var TsQ = WQ();
  function PsQ(A) {
    return RsQ.operate(function (B, Q) {
      var Z = false;
      var G;
      var Y = false;
      var I = 0;
      B.subscribe(TsQ.createOperatorSubscriber(Q, function (W) {
        Y = true;
        if (!A || A(W, I++, B)) {
          if (Z) {
            Q.error(new MsQ.SequenceError("Too many matching values"));
          }
          Z = true;
          G = W;
        }
      }, function () {
        if (Z) {
          Q.next(G);
          Q.complete();
        } else {
          Q.error(Y ? new OsQ.NotFoundError("No matching values") : new LsQ.EmptyError());
        }
      }));
    });
  }
  o9A.single = PsQ;
}