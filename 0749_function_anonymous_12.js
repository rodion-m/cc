(om5, Ok0) => {
  var I2Q = Am1();
  var W2Q = Bm1();
  var J2Q = Qm1();
  Ok0.exports = X2Q;
  function X2Q(A, B, Q) {
    var Z = W2Q(A);
    while (Z.index < (Z.keyedList || A).length) {
      I2Q(A, B, Z, function (G, Y) {
        if (G) {
          Q(G, Y);
          return;
        }
        if (Object.keys(Z.jobs).length === 0) {
          Q(null, Z.results);
          return;
        }
      });
      Z.index++;
    }
    return J2Q.bind(Z, Q);
  }
}