P4A => {
  Object.defineProperty(P4A, "__esModule", {
    value: true
  });
  P4A.throttle = undefined;
  var DrQ = IB();
  var T4A = WQ();
  var CrQ = J4();
  function UrQ(A, B) {
    return DrQ.operate(function (Q, Z) {
      var G = B ?? {};
      var Y = G.leading;
      var I = Y === undefined ? true : Y;
      var W = G.trailing;
      var J = W === undefined ? false : W;
      var X = false;
      var F = null;
      var V = null;
      var K = false;
      function H() {
        if (V !== null && V !== undefined) {
          V.unsubscribe();
        }
        V = null;
        if (J) {
          C();
          if (K) {
            Z.complete();
          }
        }
      }
      function z() {
        V = null;
        if (K) {
          Z.complete();
        }
      }
      function D(w) {
        return V = CrQ.innerFrom(A(w)).subscribe(T4A.createOperatorSubscriber(Z, H, z));
      }
      function C() {
        if (X) {
          X = false;
          var w = F;
          F = null;
          Z.next(w);
          if (!K) {
            D(w);
          }
        }
      }
      Q.subscribe(T4A.createOperatorSubscriber(Z, function (w) {
        X = true;
        F = w;
        if (!V || !!V.closed) {
          if (I) {
            C();
          } else {
            D(w);
          }
        }
      }, function () {
        K = true;
        if (!J || !X || !V || !!V.closed) {
          Z.complete();
        }
      }));
    });
  }
  P4A.throttle = UrQ;
}