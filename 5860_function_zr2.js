function zr2(A, B) {
  let Q = A.trimEnd();
  if (!Q) {
    return "";
  }
  let {
    aboveTheFold: Z,
    remainingLines: G
  } = _q6(Q, Math.max(B - kq6, 10));
  return [Z, G > 0 ? o1.dim(`… +${G} lines ${Kr2()}`) : ""].filter(Boolean).join(`
`);
}