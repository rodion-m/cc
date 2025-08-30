(A, B) => {
  return new yR({
    innerType: A,
    typeName: eA.ZodNullable,
    ...X4(B)
  });
}