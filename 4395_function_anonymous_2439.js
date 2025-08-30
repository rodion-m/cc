A => {
  return new Ni({
    typeName: eA.ZodBoolean,
    coerce: A?.coerce || false,
    ...X4(A)
  });
}