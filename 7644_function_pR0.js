function pR0(A) {
  if (A.length <= lR0) {
    return A;
  }
  let B = A.slice(0, lR0);
  let Z = A.slice(lR0).split(`
`).length;
  return `${B}

... [${Z} lines truncated] ...`;
}