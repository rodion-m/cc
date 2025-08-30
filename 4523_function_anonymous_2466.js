(A, B) => {
  return new yi({
    innerType: A,
    typeName: eA.ZodCatch,
    catchValue: typeof B.catch === "function" ? B.catch : () => B.catch,
    ...X4(B)
  });
}