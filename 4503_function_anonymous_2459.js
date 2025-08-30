(A, B) => {
  return new Si({
    values: A,
    typeName: eA.ZodNativeEnum,
    ...X4(B)
  });
}