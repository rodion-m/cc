kp => {
  var _dQ = kp && kp.__read || function (A, B) {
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
  Object.defineProperty(kp, "__esModule", {
    value: true
  });
  kp.fromEvent = undefined;
  var xdQ = J4();
  var vdQ = Y7();
  var bdQ = JN();
  var fdQ = gK1();
  var gf = g8();
  var hdQ = ej();
  var gdQ = ["addListener", "removeListener"];
  var udQ = ["addEventListener", "removeEventListener"];
  var mdQ = ["on", "off"];
  function Hn1(A, B, Q, Z) {
    if (gf.isFunction(Q)) {
      Z = Q;
      Q = undefined;
    }
    if (Z) {
      return Hn1(A, B, Q).pipe(hdQ.mapOneOrManyArgs(Z));
    }
    var G = _dQ(ldQ(A) ? udQ.map(function (W) {
      return function (J) {
        return A[W](B, J, Q);
      };
    }) : ddQ(A) ? gdQ.map(tAA(A, B)) : cdQ(A) ? mdQ.map(tAA(A, B)) : [], 2);
    var Y = G[0];
    var I = G[1];
    if (!Y) {
      if (fdQ.isArrayLike(A)) {
        return bdQ.mergeMap(function (W) {
          return Hn1(W, B, Q);
        })(xdQ.innerFrom(A));
      }
    }
    if (!Y) {
      throw new TypeError("Invalid event target");
    }
    return new vdQ.Observable(function (W) {
      function J() {
        var X = [];
        for (var F = 0; F < arguments.length; F++) {
          X[F] = arguments[F];
        }
        return W.next(X.length > 1 ? X : X[0]);
      }
      Y(J);
      return function () {
        return I(J);
      };
    });
  }
  kp.fromEvent = Hn1;
  function tAA(A, B) {
    return function (Q) {
      return function (Z) {
        return A[Q](B, Z);
      };
    };
  }
  function ddQ(A) {
    return gf.isFunction(A.addListener) && gf.isFunction(A.removeListener);
  }
  function cdQ(A) {
    return gf.isFunction(A.on) && gf.isFunction(A.off);
  }
  function ldQ(A) {
    return gf.isFunction(A.addEventListener) && gf.isFunction(A.removeEventListener);
  }
}