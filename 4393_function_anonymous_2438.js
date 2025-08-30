A => {
  return new Sy({
    checks: [],
    typeName: eA.ZodBigInt,
    coerce: A?.coerce ?? false,
    ...X4(A)
  });
}