(A, B) => {
  if (A != null && Number.isFinite(A = +A)) {
    return A;
  } else {
    return B;
  }
}