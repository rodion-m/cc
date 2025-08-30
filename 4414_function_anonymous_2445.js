A => {
  return new Ty({
    typeName: eA.ZodUnknown,
    ...X4(A)
  });
}