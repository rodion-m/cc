vp => {
  var zlQ = vp && vp.__values || function (A) {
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
  Object.defineProperty(vp, "__esModule", {
    value: true
  });
  vp.bufferTime = undefined;
  var DlQ = Zz();
  var ClQ = IB();
  var UlQ = WQ();
  var ElQ = ER();
  var $lQ = LK();
  var wlQ = MK();
  var ZBA = $R();
  function qlQ(A) {
    var Z = [];
    for (var G = 1; G < arguments.length; G++) {
      Z[G - 1] = arguments[G];
    }
    var Y = wlQ.popScheduler(Z) ?? $lQ.asyncScheduler;
    var I = Z[0] ?? null;
    var W = Z[1] || Infinity;
    return ClQ.operate(function (J, X) {
      var F = [];
      var V = false;
      function K(D) {
        var {
          buffer: C,
          subs: w
        } = D;
        w.unsubscribe();
        ElQ.arrRemove(F, D);
        X.next(C);
        if (V) {
          H();
        }
      }
      function H() {
        if (F) {
          var D = new DlQ.Subscription();
          X.add(D);
          var C = [];
          var w = {
            buffer: C,
            subs: D
          };
          F.push(w);
          ZBA.executeSchedule(D, Y, function () {
            return K(w);
          }, A);
        }
      }
      if (I !== null && I >= 0) {
        ZBA.executeSchedule(X, Y, H, I, true);
      } else {
        V = true;
      }
      H();
      var z = UlQ.createOperatorSubscriber(X, function (D) {
        var C;
        var w;
        var L = F.slice();
        try {
          for (var N = zlQ(L), T = N.next(); !T.done; T = N.next()) {
            var M = T.value;
            var P = M.buffer;
            P.push(D);
            if (W <= P.length) {
              K(M);
            }
          }
        } catch (_) {
          C = {
            error: _
          };
        } finally {
          try {
            if (T && !T.done && (w = N.return)) {
              w.call(N);
            }
          } finally {
            if (C) {
              throw C.error;
            }
          }
        }
      }, function () {
        while (F?.length) {
          X.next(F.shift().buffer);
        }
        if (z !== null && z !== undefined) {
          z.unsubscribe();
        }
        X.complete();
        X.unsubscribe();
      }, undefined, function () {
        return F = null;
      });
      J.subscribe(z);
    });
  }
  vp.bufferTime = qlQ;
}