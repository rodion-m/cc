(L38, ZXA) => {
  var QXA = "(?:" + ["\\|\\|", "\\&\\&", ";;", "\\|\\&", "\\<\\(", "\\<\\<\\<", ">>", ">\\&", "<\\&", "[&;()|<>]"].join("|") + ")";
  var tJA = new RegExp("^" + QXA + "$");
  var eJA = "|&;()<> \\t";
  var KZ9 = "\"((\\\\\"|[^\"])*?)\"";
  var HZ9 = "'((\\\\'|[^'])*?)'";
  var zZ9 = /^#$/;
  var AXA = "'";
  var BXA = "\"";
  var jr1 = "$";
  var ef = "";
  var DZ9 = 4294967296;
  for (Hz1 = 0; Hz1 < 4; Hz1++) {
    ef += (DZ9 * Math.random()).toString(16);
  }
  var Hz1;
  var CZ9 = new RegExp("^" + ef);
  function UZ9(A, B) {
    var Q = B.lastIndex;
    var Z = [];
    var G;
    while (G = B.exec(A)) {
      Z.push(G);
      if (B.lastIndex === G.index) {
        B.lastIndex += 1;
      }
    }
    B.lastIndex = Q;
    return Z;
  }
  function EZ9(A, B, Q) {
    var Z = typeof A === "function" ? A(Q) : A[Q];
    if (typeof Z === "undefined" && Q != "") {
      Z = "";
    } else if (typeof Z === "undefined") {
      Z = "$";
    }
    if (typeof Z === "object") {
      return B + ef + JSON.stringify(Z) + ef;
    }
    return B + Z;
  }
  function $Z9(A, B, Q) {
    if (!Q) {
      Q = {};
    }
    var Z = Q.escape || "\\";
    var G = `${"(\\" + Z}['"${eJA}]|[^\\s'"${eJA}])+`;
    var Y = new RegExp(["(" + QXA + ")", "(" + G + "|" + KZ9 + "|" + HZ9 + ")+"].join("|"), "g");
    var I = UZ9(A, Y);
    if (I.length === 0) {
      return [];
    }
    if (!B) {
      B = {};
    }
    var W = false;
    return I.map(function (J) {
      var X = J[0];
      if (!X || W) {
        return;
      }
      if (tJA.test(X)) {
        return {
          op: X
        };
      }
      var F = false;
      var V = false;
      var K = "";
      var H = false;
      var z;
      function D() {
        z += 1;
        var L;
        var N;
        var T = X.charAt(z);
        if (T === "{") {
          z += 1;
          if (X.charAt(z) === "}") {
            throw new Error("Bad substitution: " + X.slice(z - 2, z + 1));
          }
          L = X.indexOf("}", z);
          if (L < 0) {
            throw new Error("Bad substitution: " + X.slice(z));
          }
          N = X.slice(z, L);
          z = L;
        } else if (/[*@#?$!_-]/.test(T)) {
          N = T;
          z += 1;
        } else {
          var M = X.slice(z);
          L = M.match(/[^\w\d_]/);
          if (!L) {
            N = M;
            z = X.length;
          } else {
            N = M.slice(0, L.index);
            z += L.index - 1;
          }
        }
        return EZ9(B, "", N);
      }
      for (z = 0; z < X.length; z++) {
        var C = X.charAt(z);
        H = H || !F && (C === "*" || C === "?");
        if (V) {
          K += C;
          V = false;
        } else if (F) {
          if (C === F) {
            F = false;
          } else if (F == AXA) {
            K += C;
          } else if (C === Z) {
            z += 1;
            C = X.charAt(z);
            if (C === BXA || C === Z || C === jr1) {
              K += C;
            } else {
              K += Z + C;
            }
          } else if (C === jr1) {
            K += D();
          } else {
            K += C;
          }
        } else if (C === BXA || C === AXA) {
          F = C;
        } else if (tJA.test(C)) {
          return {
            op: X
          };
        } else if (zZ9.test(C)) {
          W = true;
          var w = {
            comment: A.slice(J.index + z + 1)
          };
          if (K.length) {
            return [K, w];
          }
          return [w];
        } else if (C === Z) {
          V = true;
        } else if (C === jr1) {
          K += D();
        } else {
          K += C;
        }
      }
      if (H) {
        return {
          op: "glob",
          pattern: K
        };
      }
      return K;
    }).reduce(function (J, X) {
      if (typeof X === "undefined") {
        return J;
      } else {
        return J.concat(X);
      }
    }, []);
  }
  ZXA.exports = function A(B, Q, Z) {
    var G = $Z9(B, Q, Z);
    if (typeof Q !== "function") {
      return G;
    }
    return G.reduce(function (Y, I) {
      if (typeof I === "object") {
        return Y.concat(I);
      }
      var W = I.split(RegExp("(" + ef + ".*?" + ef + ")", "g"));
      if (W.length === 1) {
        return Y.concat(W[0]);
      }
      return Y.concat(W.filter(Boolean).map(function (J) {
        if (CZ9.test(J)) {
          return JSON.parse(J.split(ef)[1]);
        }
        return J;
      }));
    }, []);
  };
}