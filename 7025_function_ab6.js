function ab6(A, B) {
  let Q = EJ(A);
  if (Q?.type === "tool_result" && typeof Q.content === "string" && B.every(Z => Z.type === "text")) {
    return [...A.slice(0, -1), {
      ...Q,
      content: [Q.content, ...B.map(Z => Z.text)].map(Z => Z.trim()).filter(Boolean).join(`

`)
    }];
  }
  return [...A, ...B];
}