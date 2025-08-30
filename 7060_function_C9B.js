function C9B(A) {
  return `Stop hook feedback:
${A.map(Q => `- ${Q.blockingError}`).join(`
`)}`;
}