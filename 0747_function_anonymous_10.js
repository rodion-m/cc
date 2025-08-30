(sm5, Lk0) => {
  Lk0.exports = Q2Q;
  function Q2Q(A, B) {
    var Q = !Array.isArray(A);
    var Z = {
      index: 0,
      keyedList: Q || B ? Object.keys(A) : null,
      jobs: {},
      results: Q ? {} : [],
      size: Q ? Object.keys(A).length : A.length
    };
    if (B) {
      Z.keyedList.sort(Q ? B : function (G, Y) {
        return B(A[G], A[Y]);
      });
    }
    return Z;
  }
}