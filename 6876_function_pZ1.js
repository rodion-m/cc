function pZ1(A, B) {
  if (Object.entries(B).length === 0) {
    return A;
  }
  tv6(B);
  return [sA({
    content: `<system-reminder>
As you answer the user's questions, you can use the following context:
${Object.entries(B).map(([Q, Z]) => `# ${Q}
${Z}`).join(`
`)}
      
      IMPORTANT: this context may or may not be relevant to your tasks. You should not respond to this context unless it is highly relevant to your task.
</system-reminder>
`,
    isMeta: true
  }), ...A];
}