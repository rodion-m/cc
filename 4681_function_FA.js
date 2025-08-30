(A, B) => {
  if (B.pipeStrategy === "input") {
    return C9(A.in._def, B);
  } else if (B.pipeStrategy === "output") {
    return C9(A.out._def, B);
  }
  let Q = C9(A.in._def, {
    ...B,
    currentPath: [...B.currentPath, "allOf", "0"]
  });
  let Z = C9(A.out._def, {
    ...B,
    currentPath: [...B.currentPath, "allOf", Q ? "1" : "0"]
  });
  return {
    allOf: [Q, Z].filter(G => G !== undefined)
  };
}