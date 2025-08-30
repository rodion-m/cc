({
  cwd: A = KK1.cwd(),
  path: B = KK1.env[VK1()],
  preferLocal: Q = true,
  execPath: Z = KK1.execPath,
  addExecPath: G = true
} = {}) => {
  let Y = A instanceof URL ? Zo0(A) : A;
  let I = RB1.resolve(Y);
  let W = [];
  if (Q) {
    xvQ(W, I);
  }
  if (G) {
    vvQ(W, Z, I);
  }
  return [...W, B].join(RB1.delimiter);
}