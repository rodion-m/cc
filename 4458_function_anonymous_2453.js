(A, B, Q) => {
  return new Ri({
    left: A,
    right: B,
    typeName: eA.ZodIntersection,
    ...X4(Q)
  });
}