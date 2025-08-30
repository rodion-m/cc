function MsB(A, B) {
  var Q = A == null ? 0 : A.length;
  return !!Q && CS0(A, B, 0) > -1;
}