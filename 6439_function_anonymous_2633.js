function (A, B, Q) {
  if (Q.ignoreWhitespace) {
    if (!Q.newlineIsToken || !A.includes(`
`)) {
      A = A.trim();
    }
    if (!Q.newlineIsToken || !B.includes(`
`)) {
      B = B.trim();
    }
  } else if (Q.ignoreNewlineAtEof && !Q.newlineIsToken) {
    if (A.endsWith(`
`)) {
      A = A.slice(0, -1);
    }
    if (B.endsWith(`
`)) {
      B = B.slice(0, -1);
    }
  }
  return Tw.prototype.equals.call(this, A, B, Q);
}