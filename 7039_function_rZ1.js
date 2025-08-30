function rZ1(A, B) {
  try {
    let Q = A.mapToolResultToToolResultBlockParam(B, "1");
    if (Array.isArray(Q.content) && Q.content.some(Z => Z.type === "image")) {
      return sA({
        content: Q.content,
        isMeta: true
      });
    }
    return sA({
      content: `Result of calling the ${A.name} tool: ${JSON.stringify(Q.content)}`,
      isMeta: true
    });
  } catch {
    return sA({
      content: `Result of calling the ${A.name} tool: Error`,
      isMeta: true
    });
  }
}