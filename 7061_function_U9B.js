function U9B(A) {
  return `UserPromptSubmit operation blocked by hook:
${A.map(Q => `- ${Q.blockingError}`).join(`
`)}`;
}