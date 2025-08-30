function mU({
  filePath: A,
  fileContents: B,
  edits: Q,
  ignoreWhitespace: Z = false
}) {
  let G = qZ1(ri(B));
  return wZ1(A, A, G, Q.reduce((Y, I) => {
    let {
      old_string: W,
      new_string: J
    } = I;
    let X = "replace_all" in I ? I.replace_all : false;
    let F = qZ1(ri(W));
    let V = qZ1(ri(J));
    if (X) {
      return Y.replaceAll(F, () => V);
    } else {
      return Y.replace(F, () => V);
    }
  }, G), undefined, undefined, {
    context: Y0B,
    ignoreWhitespace: Z
  }).hunks.map(Y => ({
    ...Y,
    lines: Y.lines.map(J0B)
  }));
}