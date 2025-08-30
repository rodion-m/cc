(A, B) => {
  return new Ti({
    getter: A,
    typeName: eA.ZodLazy,
    ...X4(B)
  });
}