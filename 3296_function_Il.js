(A, B) => {
  let Q = A != null;
  return [Z => B[0]({
    lengthComputable: Q,
    total: A,
    loaded: Z
  }), B[1]];
}