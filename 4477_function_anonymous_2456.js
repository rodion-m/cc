(A, B) => {
  return new Zh({
    valueType: A,
    minSize: null,
    maxSize: null,
    typeName: eA.ZodSet,
    ...X4(B)
  });
}