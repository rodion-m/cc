(A, B, Q) => {
  if (A.description) {
    Q.description = A.description;
    if (B.markdownDescription) {
      Q.markdownDescription = A.description;
    }
  }
  return Q;
}