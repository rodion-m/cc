Qy => {
  var lcQ = Qy && Qy.__read || function (A, B) {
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
  var pcQ = Qy && Qy.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(Qy, "__esModule", {
    value: true
  });
  Qy.zip = undefined;
  var icQ = Y7();
  var ncQ = J4();
  var acQ = uf();
  var scQ = K$();
  var rcQ = WQ();
  var ocQ = MK();
  function tcQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    var Q = ocQ.popResultSelector(A);
    var Z = acQ.argsOrArgArray(A);
    if (Z.length) {
      return new icQ.Observable(function (G) {
        var Y = Z.map(function () {
          return [];
        });
        var I = Z.map(function () {
          return false;
        });
        G.add(function () {
          Y = I = null;
        });
        function W(X) {
          ncQ.innerFrom(Z[X]).subscribe(rcQ.createOperatorSubscriber(G, function (F) {
            Y[X].push(F);
            if (Y.every(function (K) {
              return K.length;
            })) {
              var V = Y.map(function (K) {
                return K.shift();
              });
              G.next(Q ? Q.apply(undefined, pcQ([], lcQ(V))) : V);
              if (Y.some(function (K, H) {
                return !K.length && I[H];
              })) {
                G.complete();
              }
            }
          }, function () {
            I[X] = true;
            if (!Y[X].length) {
              G.complete();
            }
          }));
        }
        for (var J = 0; !G.closed && J < Z.length; J++) {
          W(J);
        }
        return function () {
          Y = I = null;
        };
      });
    } else {
      return scQ.EMPTY;
    }
  }
  Qy.zip = tcQ;
}