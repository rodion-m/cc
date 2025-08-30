function z9B(A, B) {
  let Q = B.map(Z => `- ${Z.blockingError}`).join(`
`);
  return `${A} operation blocked by hook:
${Q}`;
}