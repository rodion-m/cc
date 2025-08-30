(A, B, Q) => {
  return new q$({
    schema: B,
    effect: {
      type: "preprocess",
      transform: A
    },
    typeName: eA.ZodEffects,
    ...X4(Q)
  });
}