(GB7, s0B) => {
  s0B.exports = function (A, B) {
    if (!B) {
      B = {};
    }
    if (typeof B === "function") {
      B = {
        cmp: B
      };
    }
    var Q = typeof B.cycles === "boolean" ? B.cycles : false;
    var Z = B.cmp && function (Y) {
      return function (I) {
        return function (W, J) {
          var X = {
            key: W,
            value: I[W]
          };
          var F = {
            key: J,
            value: I[J]
          };
          return Y(X, F);
        };
      };
    }(B.cmp);
    var G = [];
    return function Y(I) {
      if (I && I.toJSON && typeof I.toJSON === "function") {
        I = I.toJSON();
      }
      if (I === undefined) {
        return;
      }
      if (typeof I == "number") {
        if (isFinite(I)) {
          return "" + I;
        } else {
          return "null";
        }
      }
      if (typeof I !== "object") {
        return JSON.stringify(I);
      }
      var W;
      var J;
      if (Array.isArray(I)) {
        J = "[";
        for (W = 0; W < I.length; W++) {
          if (W) {
            J += ",";
          }
          J += Y(I[W]) || "null";
        }
        return J + "]";
      }
      if (I === null) {
        return "null";
      }
      if (G.indexOf(I) !== -1) {
        if (Q) {
          return JSON.stringify("__cycle__");
        }
        throw new TypeError("Converting circular structure to JSON");
      }
      var X = G.push(I) - 1;
      var F = Object.keys(I).sort(Z && Z(I));
      J = "";
      for (W = 0; W < F.length; W++) {
        var V = F[W];
        var K = Y(I[V]);
        if (!K) {
          continue;
        }
        if (J) {
          J += ",";
        }
        J += JSON.stringify(V) + ":" + K;
      }
      G.splice(X, 1);
      return "{" + J + "}";
    }(A);
  };
}