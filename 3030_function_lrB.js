function lrB(A, B) {
  if (j8(A)) {
    return false;
  }
  var Q = typeof A;
  if (Q == "number" || Q == "symbol" || Q == "boolean" || A == null || Rc(A)) {
    return true;
  }
  return crB.test(A) || !drB.test(A) || B != null && A in Object(B);
}