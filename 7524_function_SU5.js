function SU5(A, B) {
  let Q = M1();
  let Z = Nd();
  let G = nf1(Z);
  let Y = MH(A, G);
  if (!Q.existsSync(Y)) {
    throw new Error(`Staged binary not found at ${Y}`);
  }
  qvB(Y, B);
  Q.rmSync(A, {
    recursive: true,
    force: true
  });
}