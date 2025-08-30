function (A, B, Q) {
  if (Q.ignoreCase) {
    A = A.toLowerCase();
    B = B.toLowerCase();
  }
  return A.trim() === B.trim();
}