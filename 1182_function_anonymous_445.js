g2A => {
  Object.defineProperty(g2A, "__esModule", {
    value: true
  });
  g2A.raceInit = g2A.race = undefined;
  var kcQ = Y7();
  var f2A = J4();
  var _cQ = uf();
  var xcQ = WQ();
  function vcQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    A = _cQ.argsOrArgArray(A);
    if (A.length === 1) {
      return f2A.innerFrom(A[0]);
    } else {
      return new kcQ.Observable(h2A(A));
    }
  }
  g2A.race = vcQ;
  function h2A(A) {
    return function (B) {
      var Q = [];
      function Z(Y) {
        Q.push(f2A.innerFrom(A[Y]).subscribe(xcQ.createOperatorSubscriber(B, function (I) {
          if (Q) {
            for (var W = 0; W < Q.length; W++) {
              if (W !== Y) {
                Q[W].unsubscribe();
              }
            }
            Q = null;
          }
          B.next(I);
        })));
      }
      for (var G = 0; Q && !B.closed && G < A.length; G++) {
        Z(G);
      }
    };
  }
  g2A.raceInit = h2A;
}