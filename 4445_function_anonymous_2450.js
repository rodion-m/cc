(A, B) => {
  return new mZ({
    shape: () => A,
    unknownKeys: "strict",
    catchall: CN.create(),
    typeName: eA.ZodObject,
    ...X4(B)
  });
}