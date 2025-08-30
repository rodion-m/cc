A => {
  return new CN({
    typeName: eA.ZodNever,
    ...X4(A)
  });
}