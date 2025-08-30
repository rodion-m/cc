function N_1(A) {
  if (typeof A === "string") {
    return A;
  }
  if (Array.isArray(A)) {
    return A.filter(B => B.type === "text").map(B => B.type === "text" ? B.text : "").join(`
`).trim() || null;
  }
  return null;
}