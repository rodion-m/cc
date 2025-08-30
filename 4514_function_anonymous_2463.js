(A, B) => {
  return new Wz({
    innerType: A,
    typeName: eA.ZodOptional,
    ...X4(B)
  });
}