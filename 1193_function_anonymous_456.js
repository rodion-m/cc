WBA => {
  Object.defineProperty(WBA, "__esModule", {
    value: true
  });
  WBA.bufferWhen = undefined;
  var TlQ = IB();
  var PlQ = $J();
  var IBA = WQ();
  var SlQ = J4();
  function jlQ(A) {
    return TlQ.operate(function (B, Q) {
      var Z = null;
      var G = null;
      function Y() {
        if (G !== null && G !== undefined) {
          G.unsubscribe();
        }
        var I = Z;
        Z = [];
        if (I) {
          Q.next(I);
        }
        SlQ.innerFrom(A()).subscribe(G = IBA.createOperatorSubscriber(Q, Y, PlQ.noop));
      }
      Y();
      B.subscribe(IBA.createOperatorSubscriber(Q, function (I) {
        if (Z === null || Z === undefined) {
          return undefined;
        } else {
          return Z.push(I);
        }
      }, function () {
        if (Z) {
          Q.next(Z);
        }
        Q.complete();
      }, undefined, function () {
        return Z = G = null;
      }));
    });
  }
  WBA.bufferWhen = jlQ;
}