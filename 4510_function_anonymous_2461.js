(A, B, Q) => {
  return new q$({
    schema: A,
    typeName: eA.ZodEffects,
    effect: B,
    ...X4(Q)
  });
}