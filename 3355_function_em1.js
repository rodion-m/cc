function em1(A) {
  return function B(Q) {
    return A.apply(null, Q);
  };
}