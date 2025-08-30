Vy => {
  var DsQ = Vy && Vy.__read || function (A, B) {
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
  var CsQ = Vy && Vy.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(Vy, "__esModule", {
    value: true
  });
  Vy.share = undefined;
  var n9A = J4();
  var UsQ = qJ();
  var a9A = Vp();
  var EsQ = IB();
  function $sQ(A = {}) {
    var B = A.connector;
    var Q = B === undefined ? function () {
      return new UsQ.Subject();
    } : B;
    var Z = A.resetOnError;
    var G = Z === undefined ? true : Z;
    var Y = A.resetOnComplete;
    var I = Y === undefined ? true : Y;
    var W = A.resetOnRefCountZero;
    var J = W === undefined ? true : W;
    return function (X) {
      var F;
      var V;
      var K;
      var H = 0;
      var z = false;
      var D = false;
      function C() {
        if (V !== null && V !== undefined) {
          V.unsubscribe();
        }
        V = undefined;
      }
      function w() {
        C();
        F = K = undefined;
        z = D = false;
      }
      function L() {
        var N = F;
        w();
        if (N !== null && N !== undefined) {
          N.unsubscribe();
        }
      }
      return EsQ.operate(function (N, T) {
        H++;
        if (!D && !z) {
          C();
        }
        var M = K = K ?? Q();
        T.add(function () {
          H--;
          if (H === 0 && !D && !z) {
            V = La1(L, J);
          }
        });
        M.subscribe(T);
        if (!F && H > 0) {
          F = new a9A.SafeSubscriber({
            next: function (P) {
              return M.next(P);
            },
            error: function (P) {
              D = true;
              C();
              V = La1(w, G, P);
              M.error(P);
            },
            complete: function () {
              z = true;
              C();
              V = La1(w, I);
              M.complete();
            }
          });
          n9A.innerFrom(N).subscribe(F);
        }
      })(X);
    };
  }
  Vy.share = $sQ;
  function La1(A, B) {
    var Q = [];
    for (var Z = 2; Z < arguments.length; Z++) {
      Q[Z - 2] = arguments[Z];
    }
    if (B === true) {
      A();
      return;
    }
    if (B === false) {
      return;
    }
    var G = new a9A.SafeSubscriber({
      next: function () {
        G.unsubscribe();
        A();
      }
    });
    return n9A.innerFrom(B.apply(undefined, CsQ([], DsQ(Q)))).subscribe(G);
  }
}