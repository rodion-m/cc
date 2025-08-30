function sF(A) {
  let B = M1();
  let {
    resolvedPath: Q,
    isSymlink: Z
  } = OK(B, A);
  if (Z) {
    x1(`Reading through symlink: ${A} -> ${Q}`);
  }
  let G = RJ(Q);
  return B.readFileSync(Q, {
    encoding: G
  }).replaceAll(`\r
`, `
`);
}