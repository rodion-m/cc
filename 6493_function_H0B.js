function H0B(A, B) {
  return wZ1("file.txt", "file.txt", A, B, undefined, undefined, {
    context: 8
  }).hunks.map(Z => ({
    startLine: Z.oldStart,
    content: Z.lines.filter(G => !G.startsWith("-")).map(G => G.slice(1)).join(`
`)
  })).map(vy).join(`
...
`);
}