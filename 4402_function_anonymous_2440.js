A => {
  return new Bh({
    checks: [],
    coerce: A?.coerce || false,
    typeName: eA.ZodDate,
    ...X4(A)
  });
}