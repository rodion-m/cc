(A, B) => {
  return new Pi({
    value: A,
    typeName: eA.ZodLiteral,
    ...X4(B)
  });
}