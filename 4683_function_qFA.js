function qFA(A, B) {
  let Z = {
    type: "array",
    uniqueItems: true,
    items: C9(A.valueType._def, {
      ...B,
      currentPath: [...B.currentPath, "items"]
    })
  };
  if (A.minSize) {
    o6(Z, "minItems", A.minSize.value, A.minSize.message, B);
  }
  if (A.maxSize) {
    o6(Z, "maxItems", A.maxSize.value, A.maxSize.message, B);
  }
  return Z;
}