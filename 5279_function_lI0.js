function lI0(A) {
  return cI0(A).reverse().map(B => ({
    ...B,
    code: B.endCode
  }));
}