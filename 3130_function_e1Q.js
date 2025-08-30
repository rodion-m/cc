function e1Q(A) {
  if (typeof A == "function") {
    return A;
  }
  if (A == null) {
    return Pc;
  }
  if (typeof A == "object") {
    if (j8(A)) {
      return Cy0(A[0], A[1]);
    } else {
      return Hy0(A);
    }
  }
  return $y0(A);
}