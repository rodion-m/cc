Ay => {
  var PmQ = Ay && Ay.__read || function (A, B) {
    var Q = typeof Symbol === "function" && A[Symbol.iterator];
    if (!Q) {
      return A;
    }
    var Z = Q.call(A);
    var G;
    var Y = [];
    var I;
    try {
      while ((B === undefined || B-- > 0) && !(G = Z.next()).done) {
        Y.push(G.value);
      }
    } catch (W) {
      I = {
        error: W
      };
    } finally {
      try {
        if (G && !G.done && (Q = Z.return)) {
          Q.call(Z);
        }
      } finally {
        if (I) {
          throw I.error;
        }
      }
    }
    return Y;
  };
  var zAA = Ay && Ay.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(Ay, "__esModule", {
    value: true
  });
  Ay.bindCallbackInternals = undefined;
  var SmQ = mB1();
  var jmQ = Y7();
  var ymQ = jp();
  var kmQ = ej();
  var _mQ = Sp();
  var xmQ = fK1();
  function Xn1(A, B, Q, Z) {
    if (Q) {
      if (SmQ.isScheduler(Q)) {
        Z = Q;
      } else {
        return function () {
          var G = [];
          for (var Y = 0; Y < arguments.length; Y++) {
            G[Y] = arguments[Y];
          }
          return Xn1(A, B, Z).apply(this, G).pipe(kmQ.mapOneOrManyArgs(Q));
        };
      }
    }
    if (Z) {
      return function () {
        var G = [];
        for (var Y = 0; Y < arguments.length; Y++) {
          G[Y] = arguments[Y];
        }
        return Xn1(A, B).apply(this, G).pipe(ymQ.subscribeOn(Z), _mQ.observeOn(Z));
      };
    }
    return function () {
      var G = this;
      var Y = [];
      for (var I = 0; I < arguments.length; I++) {
        Y[I] = arguments[I];
      }
      var W = new xmQ.AsyncSubject();
      var J = true;
      return new jmQ.Observable(function (X) {
        var F = W.subscribe(X);
        if (J) {
          J = false;
          var V = false;
          var K = false;
          B.apply(G, zAA(zAA([], PmQ(Y)), [function () {
            var H = [];
            for (var z = 0; z < arguments.length; z++) {
              H[z] = arguments[z];
            }
            if (A) {
              var D = H.shift();
              if (D != null) {
                W.error(D);
                return;
              }
            }
            W.next(H.length > 1 ? H : H[0]);
            K = true;
            if (V) {
              W.complete();
            }
          }]));
          if (K) {
            W.complete();
          }
          V = true;
        }
        return F;
      });
    };
  }
  Ay.bindCallbackInternals = Xn1;
}