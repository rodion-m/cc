A => {
  return new Py({
    checks: [],
    typeName: eA.ZodNumber,
    coerce: A?.coerce || false,
    ...X4(A)
  });
}