xp => {
  var qn1 = xp && xp.__values || function (A) {
    var B = typeof Symbol === "function" && Symbol.iterator;
    var Q = B && A[B];
    var Z = 0;
    if (Q) {
      return Q.call(A);
    }
    if (A && typeof A.length === "number") {
      return {
        next: function () {
          if (A && Z >= A.length) {
            A = undefined;
          }
          return {
            value: A && A[Z++],
            done: !A
          };
        }
      };
    }
    throw new TypeError(B ? "Object is not iterable." : "Symbol.iterator is not defined.");
  };
  Object.defineProperty(xp, "__esModule", {
    value: true
  });
  xp.bufferCount = undefined;
  var FlQ = IB();
  var VlQ = WQ();
  var KlQ = ER();
  function HlQ(A, B = null) {
    B = B ?? A;
    return FlQ.operate(function (Q, Z) {
      var G = [];
      var Y = 0;
      Q.subscribe(VlQ.createOperatorSubscriber(Z, function (I) {
        var W;
        var J;
        var X;
        var F;
        var V = null;
        if (Y++ % B === 0) {
          G.push([]);
        }
        try {
          for (var K = qn1(G), H = K.next(); !H.done; H = K.next()) {
            var z = H.value;
            z.push(I);
            if (A <= z.length) {
              V = V ?? [];
              V.push(z);
            }
          }
        } catch (w) {
          W = {
            error: w
          };
        } finally {
          try {
            if (H && !H.done && (J = K.return)) {
              J.call(K);
            }
          } finally {
            if (W) {
              throw W.error;
            }
          }
        }
        if (V) {
          try {
            for (var D = qn1(V), C = D.next(); !C.done; C = D.next()) {
              var z = C.value;
              KlQ.arrRemove(G, z);
              Z.next(z);
            }
          } catch (w) {
            X = {
              error: w
            };
          } finally {
            try {
              if (C && !C.done && (F = D.return)) {
                F.call(D);
              }
            } finally {
              if (X) {
                throw X.error;
              }
            }
          }
        }
      }, function () {
        var I;
        var W;
        try {
          for (var J = qn1(G), X = J.next(); !X.done; X = J.next()) {
            var F = X.value;
            Z.next(F);
          }
        } catch (V) {
          I = {
            error: V
          };
        } finally {
          try {
            if (X && !X.done && (W = J.return)) {
              W.call(J);
            }
          } finally {
            if (I) {
              throw I.error;
            }
          }
        }
        Z.complete();
      }, undefined, function () {
        G = null;
      }));
    });
  }
  xp.bufferCount = HlQ;
}