function q_1(A) {
  if (A.type !== "assistant") {
    return null;
  }
  if (Array.isArray(A.message.content)) {
    return A.message.content.filter(B => B.type === "text").map(B => B.type === "text" ? B.text : "").join(`
`).trim() || null;
  }
  return null;
}