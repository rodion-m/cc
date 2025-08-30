sAA => {
  Object.defineProperty(sAA, "__esModule", {
    value: true
  });
  sAA.forkJoin = undefined;
  var OdQ = Y7();
  var RdQ = Vn1();
  var TdQ = J4();
  var PdQ = MK();
  var SdQ = WQ();
  var jdQ = ej();
  var ydQ = Kn1();
  function kdQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    var Q = PdQ.popResultSelector(A);
    var Z = RdQ.argsArgArrayOrObject(A);
    var G = Z.args;
    var Y = Z.keys;
    var I = new OdQ.Observable(function (W) {
      var J = G.length;
      if (!J) {
        W.complete();
        return;
      }
      var X = new Array(J);
      var F = J;
      var V = J;
      function K(z) {
        var D = false;
        TdQ.innerFrom(G[z]).subscribe(SdQ.createOperatorSubscriber(W, function (C) {
          if (!D) {
            D = true;
            V--;
          }
          X[z] = C;
        }, function () {
          return F--;
        }, undefined, function () {
          if (!F || !D) {
            if (!V) {
              W.next(Y ? ydQ.createObject(Y, X) : X);
            }
            W.complete();
          }
        }));
      }
      for (var H = 0; H < J; H++) {
        K(H);
      }
    });
    if (Q) {
      return I.pipe(jdQ.mapOneOrManyArgs(Q));
    } else {
      return I;
    }
  }
  sAA.forkJoin = kdQ;
}