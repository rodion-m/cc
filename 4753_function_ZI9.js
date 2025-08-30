(A, B) => {
  if (X6.isAbsolute(A)) {
    return A;
  }
  return X6.join(B, A);
}