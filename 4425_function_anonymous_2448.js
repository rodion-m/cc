(A, B) => {
  return new $$({
    type: A,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: eA.ZodArray,
    ...X4(B)
  });
}