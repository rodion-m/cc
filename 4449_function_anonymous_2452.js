(A, B) => {
  return new Oi({
    options: A,
    typeName: eA.ZodUnion,
    ...X4(B)
  });
}