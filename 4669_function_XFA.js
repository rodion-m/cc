function XFA(A, B) {
  if (B.mapStrategy === "record") {
    return bz1(A, B);
  }
  let Q = C9(A.keyType._def, {
    ...B,
    currentPath: [...B.currentPath, "items", "items", "0"]
  }) || {};
  let Z = C9(A.valueType._def, {
    ...B,
    currentPath: [...B.currentPath, "items", "items", "1"]
  }) || {};
  return {
    type: "array",
    maxItems: 125,
    items: {
      type: "array",
      items: [Q, Z],
      minItems: 2,
      maxItems: 2
    }
  };
}