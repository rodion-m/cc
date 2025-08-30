_AA => {
  Object.defineProperty(_AA, "__esModule", {
    value: true
  });
  _AA.mergeInternals = undefined;
  var AdQ = J4();
  var BdQ = $R();
  var kAA = WQ();
  function QdQ(A, B, Q, Z, G, Y, I, W) {
    var J = [];
    var X = 0;
    var F = 0;
    var V = false;
    function K() {
      if (V && !J.length && !X) {
        B.complete();
      }
    }
    function H(D) {
      if (X < Z) {
        return z(D);
      } else {
        return J.push(D);
      }
    }
    function z(D) {
      if (Y) {
        B.next(D);
      }
      X++;
      var C = false;
      AdQ.innerFrom(Q(D, F++)).subscribe(kAA.createOperatorSubscriber(B, function (w) {
        if (G !== null && G !== undefined) {
          G(w);
        }
        if (Y) {
          H(w);
        } else {
          B.next(w);
        }
      }, function () {
        C = true;
      }, undefined, function () {
        if (C) {
          try {
            X--;
            function w() {
              var L = J.shift();
              if (I) {
                BdQ.executeSchedule(B, I, function () {
                  return z(L);
                });
              } else {
                z(L);
              }
            }
            while (J.length && X < Z) {
              w();
            }
            K();
          } catch (L) {
            B.error(L);
          }
        }
      }));
    }
    A.subscribe(kAA.createOperatorSubscriber(B, H, function () {
      V = true;
      K();
    }));
    return function () {
      if (W !== null && W !== undefined) {
        W();
      }
    };
  }
  _AA.mergeInternals = QdQ;
}