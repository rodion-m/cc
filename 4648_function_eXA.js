function eXA(A, B) {
  let Q = {
    type: "array"
  };
  if (A.type?._def && A.type?._def?.typeName !== eA.ZodAny) {
    Q.items = C9(A.type._def, {
      ...B,
      currentPath: [...B.currentPath, "items"]
    });
  }
  if (A.minLength) {
    o6(Q, "minItems", A.minLength.value, A.minLength.message, B);
  }
  if (A.maxLength) {
    o6(Q, "maxItems", A.maxLength.value, A.maxLength.message, B);
  }
  if (A.exactLength) {
    o6(Q, "minItems", A.exactLength.value, A.exactLength.message, B);
    o6(Q, "maxItems", A.exactLength.value, A.exactLength.message, B);
  }
  return Q;
}