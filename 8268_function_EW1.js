function EW1(A, B, Q, Z) {
  let G;
  if (A.getPath && B) {
    let Y = A.inputSchema.safeParse(B);
    if (Y.success) {
      let I = A.getPath(Y.data);
      if (I) {
        G = by(I);
      }
    }
  }
  return {
    decision: Q,
    source: Z,
    tool_name: A.name,
    ...(G && {
      language: G
    })
  };
}