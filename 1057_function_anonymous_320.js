(yo5, Mr0) => {
  Mr0.exports = Nr0;
  Nr0.sync = IvQ;
  var qr0 = X1("fs");
  function Nr0(A, B, Q) {
    qr0.stat(A, function (Z, G) {
      Q(Z, Z ? false : Lr0(G, B));
    });
  }
  function IvQ(A, B) {
    return Lr0(qr0.statSync(A), B);
  }
  function Lr0(A, B) {
    return A.isFile() && WvQ(A, B);
  }
  function WvQ(A, B) {
    var {
      mode: Q,
      uid: Z,
      gid: G
    } = A;
    var Y = B.uid !== undefined ? B.uid : process.getuid && process.getuid();
    var I = B.gid !== undefined ? B.gid : process.getgid && process.getgid();
    var W = parseInt("100", 8);
    var J = parseInt("010", 8);
    var X = parseInt("001", 8);
    var F = W | J;
    var V = Q & X || Q & J && G === I || Q & W && Z === Y || Q & F && Y === 0;
    return V;
  }
}