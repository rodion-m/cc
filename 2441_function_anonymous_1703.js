(A47, jBB) => {
  var fk1 = pD0();
  var Nx6 = TBB();
  var e97 = iD0();
  function PBB(A) {
    return A === undefined || A === null;
  }
  function Lx6(A) {
    var B = {};
    for (var Q in A) {
      B[Q] = A[Q];
    }
    return B;
  }
  function SBB(A) {
    A = Lx6(A || {});
    A.whiteList = A.whiteList || fk1.whiteList;
    A.onAttr = A.onAttr || fk1.onAttr;
    A.onIgnoreAttr = A.onIgnoreAttr || fk1.onIgnoreAttr;
    A.safeAttrValue = A.safeAttrValue || fk1.safeAttrValue;
    this.options = A;
  }
  SBB.prototype.process = function (A) {
    A = A || "";
    A = A.toString();
    if (!A) {
      return "";
    }
    var B = this;
    var Q = B.options;
    var Z = Q.whiteList;
    var G = Q.onAttr;
    var Y = Q.onIgnoreAttr;
    var I = Q.safeAttrValue;
    var W = Nx6(A, function (J, X, F, V, K) {
      var H = Z[F];
      var z = false;
      if (H === true) {
        z = H;
      } else if (typeof H === "function") {
        z = H(V);
      } else if (H instanceof RegExp) {
        z = H.test(V);
      }
      if (z !== true) {
        z = false;
      }
      V = I(F, V);
      if (!V) {
        return;
      }
      var D = {
        position: X,
        sourcePosition: J,
        source: K,
        isWhite: z
      };
      if (z) {
        var C = G(F, V, D);
        if (PBB(C)) {
          return F + ":" + V;
        } else {
          return C;
        }
      } else {
        var C = Y(F, V, D);
        if (!PBB(C)) {
          return C;
        }
      }
    });
    return W;
  };
  jBB.exports = SBB;
}