(A, B) => {
  if (B.currentPath.toString() === B.propertyPath?.toString()) {
    return C9(A.innerType._def, B);
  }
  let Q = C9(A.innerType._def, {
    ...B,
    currentPath: [...B.currentPath, "anyOf", "1"]
  });
  if (Q) {
    return {
      anyOf: [{
        not: {}
      }, Q]
    };
  } else {
    return {};
  }
}