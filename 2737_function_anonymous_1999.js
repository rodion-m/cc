(xV7, kqB) => {
  kqB.exports = yqB;
  var cw0 = /[\s{}=;:[\],'"()<>]/g;
  var t85 = /(?:"([^"\\]*(?:\\.[^"\\]*)*)")/g;
  var e85 = /(?:'([^'\\]*(?:\\.[^'\\]*)*)')/g;
  var A75 = /^ *[*/]+ */;
  var B75 = /^\s*\*?\/*/;
  var Q75 = /\n/g;
  var Z75 = /\s/;
  var G75 = /\\(.?)/g;
  var Y75 = {
    "0": "\0",
    r: "\r",
    n: `
`,
    t: "\t"
  };
  function jqB(A) {
    return A.replace(G75, function (B, Q) {
      switch (Q) {
        case "\\":
        case "":
          return Q;
        default:
          return Y75[Q] || "";
      }
    });
  }
  yqB.unescape = jqB;
  function yqB(A, B) {
    A = A.toString();
    var Q = 0;
    var Z = A.length;
    var G = 1;
    var Y = 0;
    var I = {};
    var W = [];
    var J = null;
    function X(T) {
      return Error("illegal " + T + " (line " + G + ")");
    }
    function F() {
      var T = J === "'" ? e85 : t85;
      T.lastIndex = Q - 1;
      var M = T.exec(A);
      if (!M) {
        throw X("string");
      }
      Q = T.lastIndex;
      C(J);
      J = null;
      return jqB(M[1]);
    }
    function V(T) {
      return A.charAt(T);
    }
    function K(T, M, P) {
      var _ = {
        type: A.charAt(T++),
        lineEmpty: false,
        leading: P
      };
      var b;
      if (B) {
        b = 2;
      } else {
        b = 3;
      }
      var j = T - b;
      var l;
      do {
        if (--j < 0 || (l = A.charAt(j)) === `
`) {
          _.lineEmpty = true;
          break;
        }
      } while (l === " " || l === "\t");
      var u = A.substring(T, M).split(Q75);
      for (var o = 0; o < u.length; ++o) {
        u[o] = u[o].replace(B ? B75 : A75, "").trim();
      }
      _.text = u.join(`
`).trim();
      I[G] = _;
      Y = G;
    }
    function H(T) {
      var M = z(T);
      var P = A.substring(T, M);
      var _ = /^\s*\/\//.test(P);
      return _;
    }
    function z(T) {
      var M = T;
      while (M < Z && V(M) !== `
`) {
        M++;
      }
      return M;
    }
    function D() {
      if (W.length > 0) {
        return W.shift();
      }
      if (J) {
        return F();
      }
      var T;
      var M;
      var P;
      var _;
      var b;
      var j = Q === 0;
      do {
        if (Q === Z) {
          return null;
        }
        T = false;
        while (Z75.test(P = V(Q))) {
          if (P === `
`) {
            j = true;
            ++G;
          }
          if (++Q === Z) {
            return null;
          }
        }
        if (V(Q) === "/") {
          if (++Q === Z) {
            throw X("comment");
          }
          if (V(Q) === "/") {
            if (!B) {
              b = V(_ = Q + 1) === "/";
              while (V(++Q) !== `
`) {
                if (Q === Z) {
                  return null;
                }
              }
              ++Q;
              if (b) {
                K(_, Q - 1, j);
                j = true;
              }
              ++G;
              T = true;
            } else {
              _ = Q;
              b = false;
              if (H(Q - 1)) {
                b = true;
                do {
                  Q = z(Q);
                  if (Q === Z) {
                    break;
                  }
                  Q++;
                  if (!j) {
                    break;
                  }
                } while (H(Q));
              } else {
                Q = Math.min(Z, z(Q) + 1);
              }
              if (b) {
                K(_, Q, j);
                j = true;
              }
              G++;
              T = true;
            }
          } else if ((P = V(Q)) === "*") {
            _ = Q + 1;
            b = B || V(_) === "*";
            do {
              if (P === `
`) {
                ++G;
              }
              if (++Q === Z) {
                throw X("comment");
              }
              M = P;
              P = V(Q);
            } while (M !== "*" || P !== "/");
            ++Q;
            if (b) {
              K(_, Q - 2, j);
              j = true;
            }
            T = true;
          } else {
            return "/";
          }
        }
      } while (T);
      var l = Q;
      cw0.lastIndex = 0;
      var u = cw0.test(V(l++));
      if (!u) {
        while (l < Z && !cw0.test(V(l))) {
          ++l;
        }
      }
      var o = A.substring(Q, Q = l);
      if (o === "\"" || o === "'") {
        J = o;
      }
      return o;
    }
    function C(T) {
      W.push(T);
    }
    function w() {
      if (!W.length) {
        var T = D();
        if (T === null) {
          return null;
        }
        C(T);
      }
      return W[0];
    }
    function L(T, M) {
      var P = w();
      var _ = P === T;
      if (_) {
        D();
        return true;
      }
      if (!M) {
        throw X("token '" + P + "', '" + T + "' expected");
      }
      return false;
    }
    function N(T) {
      var M = null;
      var P;
      if (T === undefined) {
        P = I[G - 1];
        delete I[G - 1];
        if (P && (B || P.type === "*" || P.lineEmpty)) {
          M = P.leading ? P.text : null;
        }
      } else {
        if (Y < T) {
          w();
        }
        P = I[T];
        delete I[T];
        if (P && !P.lineEmpty && (B || P.type === "/")) {
          M = P.leading ? null : P.text;
        }
      }
      return M;
    }
    return Object.defineProperty({
      next: D,
      peek: w,
      push: C,
      skip: L,
      cmnt: N
    }, "line", {
      get: function () {
        return G;
      }
    });
  }
}