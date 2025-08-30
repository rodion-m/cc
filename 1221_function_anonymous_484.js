KQA => {
  Object.defineProperty(KQA, "__esModule", {
    value: true
  });
  KQA.distinctUntilKeyChanged = undefined;
  var LiQ = AH1();
  function MiQ(A, B) {
    return LiQ.distinctUntilChanged(function (Q, Z) {
      if (B) {
        return B(Q[A], Z[A]);
      } else {
        return Q[A] === Z[A];
      }
    });
  }
  KQA.distinctUntilKeyChanged = MiQ;
}