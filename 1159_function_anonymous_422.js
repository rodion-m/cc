jAA => {
  Object.defineProperty(jAA, "__esModule", {
    value: true
  });
  jAA.combineLatestInit = jAA.combineLatest = undefined;
  var imQ = Y7();
  var nmQ = Vn1();
  var TAA = wR();
  var PAA = wJ();
  var amQ = ej();
  var OAA = MK();
  var smQ = Kn1();
  var rmQ = WQ();
  var omQ = $R();
  function tmQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    var Q = OAA.popScheduler(A);
    var Z = OAA.popResultSelector(A);
    var G = nmQ.argsArgArrayOrObject(A);
    var Y = G.args;
    var I = G.keys;
    if (Y.length === 0) {
      return TAA.from([], Q);
    }
    var W = new imQ.Observable(SAA(Y, Q, I ? function (J) {
      return smQ.createObject(I, J);
    } : PAA.identity));
    if (Z) {
      return W.pipe(amQ.mapOneOrManyArgs(Z));
    } else {
      return W;
    }
  }
  jAA.combineLatest = tmQ;
  function SAA(A, B, Q = PAA.identity) {
    return function (Z) {
      RAA(B, function () {
        var G = A.length;
        var Y = new Array(G);
        var I = G;
        var W = G;
        function J(F) {
          RAA(B, function () {
            var V = TAA.from(A[F], B);
            var K = false;
            V.subscribe(rmQ.createOperatorSubscriber(Z, function (H) {
              Y[F] = H;
              if (!K) {
                K = true;
                W--;
              }
              if (!W) {
                Z.next(Q(Y.slice()));
              }
            }, function () {
              if (! --I) {
                Z.complete();
              }
            }));
          }, Z);
        }
        for (var X = 0; X < G; X++) {
          J(X);
        }
      }, Z);
    };
  }
  jAA.combineLatestInit = SAA;
  function RAA(A, B, Q) {
    if (A) {
      omQ.executeSchedule(Q, A, B);
    } else {
      B();
    }
  }
}