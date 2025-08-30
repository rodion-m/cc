function vVA(A, B = 0, Q) {
  let Y = M1().readFileSync(A, {
    encoding: "utf8"
  }).split(/\r?\n/);
  let I = Q !== undefined && Y.length - B > Q ? Y.slice(B, B + Q) : Y.slice(B);
  return {
    content: I.join(`
`),
    lineCount: I.length,
    totalLines: Y.length
  };
}