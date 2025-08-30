(U48, f5A) => {
  var y5A = j5A();
  f5A.exports = SB9;
  var k5A = "\0SLASH" + Math.random() + "\0";
  var _5A = "\0OPEN" + Math.random() + "\0";
  var xs1 = "\0CLOSE" + Math.random() + "\0";
  var x5A = "\0COMMA" + Math.random() + "\0";
  var v5A = "\0PERIOD" + Math.random() + "\0";
  function _s1(A) {
    if (parseInt(A, 10) == A) {
      return parseInt(A, 10);
    } else {
      return A.charCodeAt(0);
    }
  }
  function TB9(A) {
    return A.split("\\\\").join(k5A).split("\\{").join(_5A).split("\\}").join(xs1).split("\\,").join(x5A).split("\\.").join(v5A);
  }
  function PB9(A) {
    return A.split(k5A).join("\\").split(_5A).join("{").split(xs1).join("}").split(x5A).join(",").split(v5A).join(".");
  }
  function b5A(A) {
    if (!A) {
      return [""];
    }
    var B = [];
    var Q = y5A("{", "}", A);
    if (!Q) {
      return A.split(",");
    }
    var {
      pre: Z,
      body: G,
      post: Y
    } = Q;
    var I = Z.split(",");
    I[I.length - 1] += "{" + G + "}";
    var W = b5A(Y);
    if (Y.length) {
      I[I.length - 1] += W.shift();
      I.push.apply(I, W);
    }
    B.push.apply(B, I);
    return B;
  }
  function SB9(A) {
    if (!A) {
      return [];
    }
    if (A.substr(0, 2) === "{}") {
      A = "\\{\\}" + A.substr(2);
    }
    return FQ1(TB9(A), true).map(PB9);
  }
  function jB9(A) {
    return "{" + A + "}";
  }
  function yB9(A) {
    return /^-?0\d/.test(A);
  }
  function kB9(A, B) {
    return A <= B;
  }
  function _B9(A, B) {
    return A >= B;
  }
  function FQ1(A, B) {
    var Q = [];
    var Z = y5A("{", "}", A);
    if (!Z) {
      return [A];
    }
    var G = Z.pre;
    var Y = Z.post.length ? FQ1(Z.post, false) : [""];
    if (/\$$/.test(Z.pre)) {
      for (var I = 0; I < Y.length; I++) {
        var W = G + "{" + Z.body + "}" + Y[I];
        Q.push(W);
      }
    } else {
      var J = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(Z.body);
      var X = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(Z.body);
      var F = J || X;
      var V = Z.body.indexOf(",") >= 0;
      if (!F && !V) {
        if (Z.post.match(/,.*\}/)) {
          A = Z.pre + "{" + Z.body + xs1 + Z.post;
          return FQ1(A);
        }
        return [A];
      }
      var K;
      if (F) {
        K = Z.body.split(/\.\./);
      } else {
        K = b5A(Z.body);
        if (K.length === 1) {
          K = FQ1(K[0], false).map(jB9);
          if (K.length === 1) {
            return Y.map(function (l) {
              return Z.pre + K[0] + l;
            });
          }
        }
      }
      var H;
      if (F) {
        var z = _s1(K[0]);
        var D = _s1(K[1]);
        var C = Math.max(K[0].length, K[1].length);
        var w = K.length == 3 ? Math.abs(_s1(K[2])) : 1;
        var L = kB9;
        var N = D < z;
        if (N) {
          w *= -1;
          L = _B9;
        }
        var T = K.some(yB9);
        H = [];
        for (var M = z; L(M, D); M += w) {
          var P;
          if (X) {
            P = String.fromCharCode(M);
            if (P === "\\") {
              P = "";
            }
          } else {
            P = String(M);
            if (T) {
              var _ = C - P.length;
              if (_ > 0) {
                var b = new Array(_ + 1).join("0");
                if (M < 0) {
                  P = "-" + b + P.slice(1);
                } else {
                  P = b + P;
                }
              }
            }
          }
          H.push(P);
        }
      } else {
        H = [];
        for (var j = 0; j < K.length; j++) {
          H.push.apply(H, FQ1(K[j], false));
        }
      }
      for (var j = 0; j < H.length; j++) {
        for (var I = 0; I < Y.length; I++) {
          var W = G + H[j] + Y[I];
          if (!B || F || W) {
            Q.push(W);
          }
        }
      }
    }
    return Q;
  }
}