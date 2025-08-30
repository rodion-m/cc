function X0B({
  filePath: A,
  oldContent: B,
  newContent: Q,
  ignoreWhitespace: Z = false,
  singleHunk: G = false
}) {
  return wZ1(A, A, qZ1(B), qZ1(Q), undefined, undefined, {
    ignoreWhitespace: Z,
    context: G ? 100000 : Y0B
  }).hunks.map(Y => ({
    ...Y,
    lines: Y.lines.map(J0B)
  }));
}