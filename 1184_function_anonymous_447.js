l2A => {
  Object.defineProperty(l2A, "__esModule", {
    value: true
  });
  l2A.using = undefined;
  var ucQ = Y7();
  var mcQ = J4();
  var dcQ = K$();
  function ccQ(A, B) {
    return new ucQ.Observable(function (Q) {
      var Z = A();
      var G = B(Z);
      var Y = G ? mcQ.innerFrom(G) : dcQ.EMPTY;
      Y.subscribe(Q);
      return function () {
        if (Z) {
          Z.unsubscribe();
        }
      };
    });
  }
  l2A.using = ccQ;
}