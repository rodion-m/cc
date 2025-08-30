L2A => {
  Object.defineProperty(L2A, "__esModule", {
    value: true
  });
  L2A.onErrorResumeNext = undefined;
  var $cQ = Y7();
  var wcQ = uf();
  var qcQ = WQ();
  var N2A = $J();
  var NcQ = J4();
  function LcQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    var Q = wcQ.argsOrArgArray(A);
    return new $cQ.Observable(function (Z) {
      var G = 0;
      function Y() {
        if (G < Q.length) {
          var I = undefined;
          try {
            I = NcQ.innerFrom(Q[G++]);
          } catch (J) {
            Y();
            return;
          }
          var W = new qcQ.OperatorSubscriber(Z, undefined, N2A.noop, N2A.noop);
          I.subscribe(W);
          W.add(Y);
        } else {
          Z.complete();
        }
      }
      Y();
    });
  }
  L2A.onErrorResumeNext = LcQ;
}