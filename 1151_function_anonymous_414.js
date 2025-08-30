XAA => {
  Object.defineProperty(XAA, "__esModule", {
    value: true
  });
  XAA.timeout = XAA.TimeoutError = undefined;
  var FmQ = LK();
  var VmQ = cK1();
  var KmQ = IB();
  var HmQ = J4();
  var zmQ = aj();
  var DmQ = WQ();
  var CmQ = $R();
  XAA.TimeoutError = zmQ.createErrorClass(function (A) {
    return function B(Q = null) {
      A(this);
      this.message = "Timeout has occurred";
      this.name = "TimeoutError";
      this.info = Q;
    };
  });
  function UmQ(A, B) {
    var Q = VmQ.isValidDate(A) ? {
      first: A
    } : typeof A === "number" ? {
      each: A
    } : A;
    var Z = Q.first;
    var G = Q.each;
    var Y = Q.with;
    var I = Y === undefined ? EmQ : Y;
    var W = Q.scheduler;
    var J = W === undefined ? B ?? FmQ.asyncScheduler : W;
    var X = Q.meta;
    var F = X === undefined ? null : X;
    if (Z == null && G == null) {
      throw new TypeError("No timeout provided.");
    }
    return KmQ.operate(function (V, K) {
      var H;
      var z;
      var D = null;
      var C = 0;
      function w(L) {
        z = CmQ.executeSchedule(K, J, function () {
          try {
            H.unsubscribe();
            HmQ.innerFrom(I({
              meta: F,
              lastValue: D,
              seen: C
            })).subscribe(K);
          } catch (N) {
            K.error(N);
          }
        }, L);
      }
      H = V.subscribe(DmQ.createOperatorSubscriber(K, function (L) {
        if (z !== null && z !== undefined) {
          z.unsubscribe();
        }
        C++;
        K.next(D = L);
        if (G > 0) {
          w(G);
        }
      }, undefined, undefined, function () {
        if (!z?.closed) {
          if (z !== null && z !== undefined) {
            z.unsubscribe();
          }
        }
        D = null;
      }));
      if (!C) {
        w(Z != null ? typeof Z === "number" ? Z : +Z - J.now() : G);
      }
    });
  }
  XAA.timeout = UmQ;
  function EmQ(A) {
    throw new XAA.TimeoutError(A);
  }
}