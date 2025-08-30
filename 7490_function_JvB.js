function JvB(A) {
  return A.map(([B, Q]) => {
    let Z = `Version ${B}:`;
    let G = Q.map(Y => `• ${Y}`).join(`
`);
    return `${Z}
${G}`;
  }).join(`

`);
}