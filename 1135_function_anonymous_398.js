L0A => {
  Object.defineProperty(L0A, "__esModule", {
    value: true
  });
  L0A.scheduleIterable = undefined;
  var HuQ = Y7();
  var zuQ = oi1();
  var DuQ = g8();
  var N0A = $R();
  function CuQ(A, B) {
    return new HuQ.Observable(function (Q) {
      var Z;
      N0A.executeSchedule(Q, B, function () {
        Z = A[zuQ.iterator]();
        N0A.executeSchedule(Q, B, function () {
          var G;
          var Y;
          var I;
          try {
            G = Z.next();
            Y = G.value;
            I = G.done;
          } catch (W) {
            Q.error(W);
            return;
          }
          if (I) {
            Q.complete();
          } else {
            Q.next(Y);
          }
        }, 0, true);
      });
      return function () {
        return DuQ.isFunction(Z?.return) && Z.return();
      };
    });
  }
  L0A.scheduleIterable = CuQ;
}