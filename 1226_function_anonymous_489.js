MQA => {
  Object.defineProperty(MQA, "__esModule", {
    value: true
  });
  MQA.exhaustMap = undefined;
  var ciQ = qR();
  var qQA = J4();
  var liQ = IB();
  var NQA = WQ();
  function LQA(A, B) {
    if (B) {
      return function (Q) {
        return Q.pipe(LQA(function (Z, G) {
          return qQA.innerFrom(A(Z, G)).pipe(ciQ.map(function (Y, I) {
            return B(Z, Y, G, I);
          }));
        }));
      };
    }
    return liQ.operate(function (Q, Z) {
      var G = 0;
      var Y = null;
      var I = false;
      Q.subscribe(NQA.createOperatorSubscriber(Z, function (W) {
        if (!Y) {
          Y = NQA.createOperatorSubscriber(Z, undefined, function () {
            Y = null;
            if (I) {
              Z.complete();
            }
          });
          qQA.innerFrom(A(W, G++)).subscribe(Y);
        }
      }, function () {
        I = true;
        if (!Y) {
          Z.complete();
        }
      }));
    });
  }
  MQA.exhaustMap = LQA;
}