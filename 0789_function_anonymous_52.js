(fd5, Bx0) => {
  Bx0.exports = function (A, B) {
    Object.keys(B).forEach(function (Q) {
      A[Q] = A[Q] || B[Q];
    });
    return A;
  };
}