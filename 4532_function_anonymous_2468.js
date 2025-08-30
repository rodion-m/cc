(A, B) => {
  return new ki({
    innerType: A,
    typeName: eA.ZodReadonly,
    ...X4(B)
  });
}