async function xVA(A, B, {
  limit: Q,
  offset: Z
}, G, Y) {
  let I = nz1(az1(Y), B);
  let J = (await cH1([A], {
    cwd: B,
    nocase: true,
    nodir: true,
    signal: G,
    stat: true,
    withFileTypes: true,
    ignore: I
  })).sort((F, V) => (F.mtimeMs ?? 0) - (V.mtimeMs ?? 0));
  let X = J.length > Z + Q;
  return {
    files: J.slice(Z, Z + Q).map(F => F.fullpath()),
    truncated: X
  };
}