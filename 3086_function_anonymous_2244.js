function (A) {
  if (A == null) {
    return [];
  }
  A = Object(A);
  return yJ1(Sj0(A), function (B) {
    return jtB.call(A, B);
  });
}