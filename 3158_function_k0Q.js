function k0Q(A, B, Q) {
  var Z = -1;
  var G = B.length;
  var Y = {};
  while (++Z < G) {
    var I = B[Z];
    var W = Tj(A, I);
    if (Q(W, I)) {
      BX1(Y, nD(I, A), W);
    }
  }
  return Y;
}