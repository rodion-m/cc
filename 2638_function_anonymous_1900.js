(jX7, lDB) => {
  lDB.exports = d25;
  function d25(A, B, Q) {
    var Z = Q || 8192;
    var G = Z >>> 1;
    var Y = null;
    var I = Z;
    return function W(J) {
      if (J < 1 || J > G) {
        return A(J);
      }
      if (I + J > Z) {
        Y = A(Z);
        I = 0;
      }
      var X = B.call(Y, I, I += J);
      if (I & 7) {
        I = (I | 7) + 1;
      }
      return X;
    };
  }
}