(t97, RBB) => {
  var dZ1 = iD0();
  function qx6(A, B) {
    A = dZ1.trimRight(A);
    if (A[A.length - 1] !== ";") {
      A += ";";
    }
    var Q = A.length;
    var Z = false;
    var G = 0;
    var Y = 0;
    var I = "";
    function W() {
      if (!Z) {
        var F = dZ1.trim(A.slice(G, Y));
        var V = F.indexOf(":");
        if (V !== -1) {
          var K = dZ1.trim(F.slice(0, V));
          var H = dZ1.trim(F.slice(V + 1));
          if (K) {
            var z = B(G, I.length, K, H, F);
            if (z) {
              I += z + "; ";
            }
          }
        }
      }
      G = Y + 1;
    }
    for (; Y < Q; Y++) {
      var J = A[Y];
      if (J === "/" && A[Y + 1] === "*") {
        var X = A.indexOf("*/", Y + 2);
        if (X === -1) {
          break;
        }
        Y = X + 1;
        G = Y + 1;
        Z = false;
      } else if (J === "(") {
        Z = true;
      } else if (J === ")") {
        Z = false;
      } else if (J === ";") {
        if (Z) ;else {
          W();
        }
      } else if (J === `
`) {
        W();
      }
    }
    return dZ1.trim(I);
  }
  RBB.exports = qx6;
}