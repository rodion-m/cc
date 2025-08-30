(tm5, FX1) => {
  var Tk0 = Am1();
  var F2Q = Bm1();
  var V2Q = Qm1();
  FX1.exports = K2Q;
  FX1.exports.ascending = Pk0;
  FX1.exports.descending = H2Q;
  function K2Q(A, B, Q, Z) {
    var G = F2Q(A, Q);
    Tk0(A, B, G, function Y(I, W) {
      if (I) {
        Z(I, W);
        return;
      }
      G.index++;
      if (G.index < (G.keyedList || A).length) {
        Tk0(A, B, G, Y);
        return;
      }
      Z(null, G.results);
    });
    return V2Q.bind(G, Z);
  }
  function Pk0(A, B) {
    if (A < B) {
      return -1;
    } else if (A > B) {
      return 1;
    } else {
      return 0;
    }
  }
  function H2Q(A, B) {
    return Pk0(A, B) * -1;
  }
}