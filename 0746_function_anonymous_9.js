(am5, Nk0) => {
  var qk0 = tu1();
  var eAQ = eu1();
  Nk0.exports = A2Q;
  function A2Q(A, B, Q, Z) {
    var G = Q.keyedList ? Q.keyedList[Q.index] : Q.index;
    Q.jobs[G] = B2Q(B, G, A[G], function (Y, I) {
      if (!(G in Q.jobs)) {
        return;
      }
      delete Q.jobs[G];
      if (Y) {
        eAQ(Q);
      } else {
        Q.results[G] = I;
      }
      Z(Y, Q.results);
    });
  }
  function B2Q(A, B, Q, Z) {
    var G;
    if (A.length == 2) {
      G = A(Q, qk0(Z));
    } else {
      G = A(Q, B, qk0(Z));
    }
    return G;
  }
}