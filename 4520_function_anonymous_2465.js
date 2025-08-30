(A, B) => {
  return new ji({
    innerType: A,
    typeName: eA.ZodDefault,
    defaultValue: typeof B.default === "function" ? B.default : () => B.default,
    ...X4(B)
  });
}