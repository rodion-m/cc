function r0Q(A, B, Q) {
  var Z = -1;
  var G = A.length;
  var Y = B.length;
  var I = {};
  while (++Z < G) {
    var W = Z < Y ? B[Z] : undefined;
    Q(I, A[Z], W);
  }
  return I;
}