p4A => {
  Object.defineProperty(p4A, "__esModule", {
    value: true
  });
  p4A.windowTime = undefined;
  var drQ = qJ();
  var crQ = LK();
  var lrQ = Zz();
  var prQ = IB();
  var irQ = WQ();
  var nrQ = ER();
  var arQ = MK();
  var l4A = $R();
  function srQ(A) {
    var Z = [];
    for (var G = 1; G < arguments.length; G++) {
      Z[G - 1] = arguments[G];
    }
    var Y = arQ.popScheduler(Z) ?? crQ.asyncScheduler;
    var I = Z[0] ?? null;
    var W = Z[1] || Infinity;
    return prQ.operate(function (J, X) {
      var F = [];
      var V = false;
      function K(C) {
        var {
          window: w,
          subs: L
        } = C;
        w.complete();
        L.unsubscribe();
        nrQ.arrRemove(F, C);
        if (V) {
          H();
        }
      }
      function H() {
        if (F) {
          var C = new lrQ.Subscription();
          X.add(C);
          var w = new drQ.Subject();
          var L = {
            window: w,
            subs: C,
            seen: 0
          };
          F.push(L);
          X.next(w.asObservable());
          l4A.executeSchedule(C, Y, function () {
            return K(L);
          }, A);
        }
      }
      if (I !== null && I >= 0) {
        l4A.executeSchedule(X, Y, H, I, true);
      } else {
        V = true;
      }
      H();
      function z(C) {
        return F.slice().forEach(C);
      }
      function D(C) {
        z(function (w) {
          var L = w.window;
          return C(L);
        });
        C(X);
        X.unsubscribe();
      }
      J.subscribe(irQ.createOperatorSubscriber(X, function (C) {
        z(function (w) {
          w.window.next(C);
          if (W <= ++w.seen) {
            K(w);
          }
        });
      }, function () {
        return D(function (C) {
          return C.complete();
        });
      }, function (C) {
        return D(function (w) {
          return w.error(C);
        });
      }));
      return function () {
        F = null;
      };
    });
  }
  p4A.windowTime = srQ;
}