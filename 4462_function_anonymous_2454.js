(A, B) => {
  if (!Array.isArray(A)) {
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  }
  return new UN({
    items: A,
    typeName: eA.ZodTuple,
    rest: null,
    ...X4(B)
  });
}