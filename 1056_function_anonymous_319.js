(jo5, $r0) => {
  $r0.exports = Er0;
  Er0.sync = YvQ;
  var Cr0 = X1("fs");
  function GvQ(A, B) {
    var Q = B.pathExt !== undefined ? B.pathExt : process.env.PATHEXT;
    if (!Q) {
      return true;
    }
    Q = Q.split(";");
    if (Q.indexOf("") !== -1) {
      return true;
    }
    for (var Z = 0; Z < Q.length; Z++) {
      var G = Q[Z].toLowerCase();
      if (G && A.substr(-G.length).toLowerCase() === G) {
        return true;
      }
    }
    return false;
  }
  function Ur0(A, B, Q) {
    if (!A.isSymbolicLink() && !A.isFile()) {
      return false;
    }
    return GvQ(B, Q);
  }
  function Er0(A, B, Q) {
    Cr0.stat(A, function (Z, G) {
      Q(Z, Z ? false : Ur0(G, A, B));
    });
  }
  function YvQ(A, B) {
    return Ur0(Cr0.statSync(A), A, B);
  }
}