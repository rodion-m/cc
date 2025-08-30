A => {
  return new E$({
    checks: [],
    typeName: eA.ZodString,
    coerce: A?.coerce ?? false,
    ...X4(A)
  });
}