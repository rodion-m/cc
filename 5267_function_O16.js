function O16(A) {
  if (gI0.has(A)) {
    return A;
  }
  if (hI0.has(A)) {
    return hI0.get(A);
  }
  A = A.slice(2);
  if (A.includes(";")) {
    A = A[0] + "0";
  }
  let B = wZ.codes.get(Number.parseInt(A, 10));
  if (B) {
    return wZ.color.ansi(B);
  }
  return wZ.reset.open;
}