function A(B, Q) {
    var G = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    var Y = G.callback;
    if (typeof G === "function") {
      Y = G;
      G = {};
    }
    var I = this;
    function W(T) {
      T = I.postProcess(T, G);
      if (Y) {
        setTimeout(function () {
          Y(T);
        }, 0);
        return true;
      } else {
        return T;
      }
    }
    B = this.castInput(B, G);
    Q = this.castInput(Q, G);
    B = this.removeEmpty(this.tokenize(B, G));
    Q = this.removeEmpty(this.tokenize(Q, G));
    var J = Q.length;
    var X = B.length;
    var F = 1;
    var V = J + X;
    if (G.maxEditLength != null) {
      V = Math.min(V, G.maxEditLength);
    }
    var K = G.timeout ?? Infinity;
    var H = Date.now() + K;
    var z = [{
      oldPos: -1,
      lastComponent: undefined
    }];
    var D = this.extractCommon(z[0], Q, B, 0, G);
    if (z[0].oldPos + 1 >= X && D + 1 >= J) {
      return W(c1B(I, z[0].lastComponent, Q, B, I.useLongestToken));
    }
    var C = -Infinity;
    var w = Infinity;
    function L() {
      for (var T = Math.max(C, -F); T <= Math.min(w, F); T += 2) {
        var M = undefined;
        var P = z[T - 1];
        var _ = z[T + 1];
        if (P) {
          z[T - 1] = undefined;
        }
        var b = false;
        if (_) {
          var j = _.oldPos - T;
          b = _ && j >= 0 && j < J;
        }
        var l = P && P.oldPos + 1 < X;
        if (!b && !l) {
          z[T] = undefined;
          continue;
        }
        if (!l || b && P.oldPos < _.oldPos) {
          M = I.addToPath(_, true, false, 0, G);
        } else {
          M = I.addToPath(P, false, true, 1, G);
        }
        D = I.extractCommon(M, Q, B, T, G);
        if (M.oldPos + 1 >= X && D + 1 >= J) {
          return W(c1B(I, M.lastComponent, Q, B, I.useLongestToken));
        } else {
          z[T] = M;
          if (M.oldPos + 1 >= X) {
            w = Math.min(w, T - 1);
          }
          if (D + 1 >= J) {
            C = Math.max(C, T + 1);
          }
        }
      }
      F++;
    }
    if (Y) {
      (function T() {
        setTimeout(function () {
          if (F > V || Date.now() > H) {
            return Y();
          }
          if (!L()) {
            T();
          }
        }, 0);
      })();
    } else {
      while (F <= V && Date.now() <= H) {
        var N = L();
        if (N) {
          return N;
        }
      }
    }
  }