(A, B) => {
  return new mZ({
    shape: () => A,
    unknownKeys: "strip",
    catchall: CN.create(),
    typeName: eA.ZodObject,
    ...X4(B)
  });
}