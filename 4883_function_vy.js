function vy({
  content: A,
  startLine: B
}) {
  if (!A) {
    return "";
  }
  return A.split(/\r?\n/).map((Z, G) => {
    let Y = G + B;
    let I = String(Y);
    if (I.length >= 6) {
      return `${I}→${Z}`;
    }
    return `${I.padStart(6, " ")}→${Z}`;
  }).join(`
`);
}