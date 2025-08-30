v9A => {
  Object.defineProperty(v9A, "__esModule", {
    value: true
  });
  v9A.retryWhen = undefined;
  var raQ = J4();
  var oaQ = qJ();
  var taQ = IB();
  var x9A = WQ();
  function eaQ(A) {
    return taQ.operate(function (B, Q) {
      var Z;
      var G = false;
      var Y;
      function I() {
        Z = B.subscribe(x9A.createOperatorSubscriber(Q, undefined, undefined, function (W) {
          if (!Y) {
            Y = new oaQ.Subject();
            raQ.innerFrom(A(Y)).subscribe(x9A.createOperatorSubscriber(Q, function () {
              if (Z) {
                return I();
              } else {
                return G = true;
              }
            }));
          }
          if (Y) {
            Y.next(W);
          }
        }));
        if (G) {
          Z.unsubscribe();
          Z = null;
          G = false;
          I();
        }
      }
      I();
    });
  }
  v9A.retryWhen = eaQ;
}