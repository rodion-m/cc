p9A => {
  Object.defineProperty(p9A, "__esModule", {
    value: true
  });
  p9A.sequenceEqual = undefined;
  var VsQ = IB();
  var KsQ = WQ();
  var HsQ = J4();
  function zsQ(A, B = function (Q, Z) {
    return Q === Z;
  }) {
    return VsQ.operate(function (Q, Z) {
      var G = l9A();
      var Y = l9A();
      function I(J) {
        Z.next(J);
        Z.complete();
      }
      function W(J, X) {
        var F = KsQ.createOperatorSubscriber(Z, function (V) {
          var {
            buffer: K,
            complete: H
          } = X;
          if (K.length === 0) {
            if (H) {
              I(false);
            } else {
              J.buffer.push(V);
            }
          } else if (!B(V, K.shift())) {
            I(false);
          }
        }, function () {
          J.complete = true;
          var {
            complete: V,
            buffer: K
          } = X;
          if (V) {
            I(K.length === 0);
          }
          if (F !== null && F !== undefined) {
            F.unsubscribe();
          }
        });
        return F;
      }
      Q.subscribe(W(G, Y));
      HsQ.innerFrom(A).subscribe(W(Y, G));
    });
  }
  p9A.sequenceEqual = zsQ;
  function l9A() {
    return {
      buffer: [],
      complete: false
    };
  }
}