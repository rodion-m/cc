function DFA(A, B) {
  if (["ZodString", "ZodNumber", "ZodBigInt", "ZodBoolean", "ZodNull"].includes(A.innerType._def.typeName) && (!A.innerType._def.checks || !A.innerType._def.checks.length)) {
    if (B.target === "openApi3") {
      return {
        type: sQ1[A.innerType._def.typeName],
        nullable: true
      };
    }
    return {
      type: [sQ1[A.innerType._def.typeName], "null"]
    };
  }
  if (B.target === "openApi3") {
    let Z = C9(A.innerType._def, {
      ...B,
      currentPath: [...B.currentPath]
    });
    if (Z && "$ref" in Z) {
      return {
        allOf: [Z],
        nullable: true
      };
    }
    return Z && {
      ...Z,
      nullable: true
    };
  }
  let Q = C9(A.innerType._def, {
    ...B,
    currentPath: [...B.currentPath, "anyOf", "0"]
  });
  return Q && {
    anyOf: [Q, {
      type: "null"
    }]
  };
}