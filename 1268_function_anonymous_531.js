G4A => {
  Object.defineProperty(G4A, "__esModule", {
    value: true
  });
  G4A.skipUntil = undefined;
  var vsQ = IB();
  var Z4A = WQ();
  var bsQ = J4();
  var fsQ = $J();
  function hsQ(A) {
    return vsQ.operate(function (B, Q) {
      var Z = false;
      var G = Z4A.createOperatorSubscriber(Q, function () {
        if (G !== null && G !== undefined) {
          G.unsubscribe();
        }
        Z = true;
      }, fsQ.noop);
      bsQ.innerFrom(A).subscribe(G);
      B.subscribe(Z4A.createOperatorSubscriber(Q, function (Y) {
        return Z && Q.next(Y);
      }));
    });
  }
  G4A.skipUntil = hsQ;
}