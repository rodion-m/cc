(Z_B, fv) => {
  (function () {
    var A;
    var B;
    var Q;
    var Z;
    var G;
    var Y;
    var I;
    var W = {}.hasOwnProperty;
    A = function (J, ...X) {
      var F;
      var V;
      var K;
      var H;
      if (G(Object.assign)) {
        Object.assign.apply(null, arguments);
      } else {
        F = 0;
        K = X.length;
        for (; F < K; F++) {
          H = X[F];
          if (H != null) {
            for (V in H) {
              if (!W.call(H, V)) {
                continue;
              }
              J[V] = H[V];
            }
          }
        }
      }
      return J;
    };
    G = function (J) {
      return !!J && Object.prototype.toString.call(J) === "[object Function]";
    };
    Y = function (J) {
      var X;
      return !!J && ((X = typeof J) === "function" || X === "object");
    };
    Q = function (J) {
      if (G(Array.isArray)) {
        return Array.isArray(J);
      } else {
        return Object.prototype.toString.call(J) === "[object Array]";
      }
    };
    Z = function (J) {
      var X;
      if (Q(J)) {
        return !J.length;
      } else {
        for (X in J) {
          if (!W.call(J, X)) {
            continue;
          }
          return false;
        }
        return true;
      }
    };
    I = function (J) {
      var X;
      var F;
      return Y(J) && (F = Object.getPrototypeOf(J)) && (X = F.constructor) && typeof X === "function" && X instanceof X && Function.prototype.toString.call(X) === Function.prototype.toString.call(Object);
    };
    B = function (J) {
      if (G(J.valueOf)) {
        return J.valueOf();
      } else {
        return J;
      }
    };
    Z_B.assign = A;
    Z_B.isFunction = G;
    Z_B.isObject = Y;
    Z_B.isArray = Q;
    Z_B.isEmpty = Z;
    Z_B.isPlainObject = I;
    Z_B.getValue = B;
  }).call(Z_B);
}