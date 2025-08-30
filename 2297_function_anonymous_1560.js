(Kn8, Vi2) => {
  var Xi2 = XV0();
  var Fi2 = Kn8;
  (function () {
    function A(X) {
      if (X < 10) {
        return "0" + X;
      } else {
        return X;
      }
    }
    var B = /[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g;
    var Q = /[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g;
    var Z;
    var G;
    var Y = {
      "\b": "\\b",
      "\t": "\\t",
      "\n": "\\n",
      "\f": "\\f",
      "\r": "\\r",
      "\"": "\\\"",
      "\\": "\\\\"
    };
    var I;
    function W(X) {
      Q.lastIndex = 0;
      if (Q.test(X)) {
        return "\"" + X.replace(Q, function (F) {
          var V = Y[F];
          if (typeof V === "string") {
            return V;
          } else {
            return "\\u" + ("0000" + F.charCodeAt(0).toString(16)).slice(-4);
          }
        }) + "\"";
      } else {
        return "\"" + X + "\"";
      }
    }
    function J(X, F) {
      var V;
      var K;
      var H;
      var z;
      var D = Z;
      var C;
      var w = F[X];
      var L = w != null && (w instanceof Xi2 || Xi2.isBigNumber(w));
      if (w && typeof w === "object" && typeof w.toJSON === "function") {
        w = w.toJSON(X);
      }
      if (typeof I === "function") {
        w = I.call(F, X, w);
      }
      switch (typeof w) {
        case "string":
          if (L) {
            return w;
          } else {
            return W(w);
          }
        case "number":
          if (isFinite(w)) {
            return String(w);
          } else {
            return "null";
          }
        case "boolean":
        case "null":
        case "bigint":
          return String(w);
        case "object":
          if (!w) {
            return "null";
          }
          Z += G;
          C = [];
          if (Object.prototype.toString.apply(w) === "[object Array]") {
            z = w.length;
            for (V = 0; V < z; V += 1) {
              C[V] = J(V, w) || "null";
            }
            H = C.length === 0 ? "[]" : Z ? `[
${Z}${C.join(`,
${Z}`)}
${D}]` : "[" + C.join(",") + "]";
            Z = D;
            return H;
          }
          if (I && typeof I === "object") {
            z = I.length;
            for (V = 0; V < z; V += 1) {
              if (typeof I[V] === "string") {
                K = I[V];
                H = J(K, w);
                if (H) {
                  C.push(W(K) + (Z ? ": " : ":") + H);
                }
              }
            }
          } else {
            Object.keys(w).forEach(function (N) {
              var T = J(N, w);
              if (T) {
                C.push(W(N) + (Z ? ": " : ":") + T);
              }
            });
          }
          H = C.length === 0 ? "{}" : Z ? `{
${Z}${C.join(`,
${Z}`)}
${D}}` : "{" + C.join(",") + "}";
          Z = D;
          return H;
      }
    }
    if (typeof Fi2.stringify !== "function") {
      Fi2.stringify = function (X, F, V) {
        var K;
        Z = "";
        G = "";
        if (typeof V === "number") {
          for (K = 0; K < V; K += 1) {
            G += " ";
          }
        } else if (typeof V === "string") {
          G = V;
        }
        I = F;
        if (F && typeof F !== "function" && (typeof F !== "object" || typeof F.length !== "number")) {
          throw new Error("JSON.stringify");
        }
        return J("", {
          "": X
        });
      };
    }
  })();
}