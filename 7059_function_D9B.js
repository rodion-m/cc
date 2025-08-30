function D9B(A, B) {
  let Q = B.map(Z => `- ${Z.blockingError}`).join(`
`);
  return `${A} operation feedback:
${Q}`;
}