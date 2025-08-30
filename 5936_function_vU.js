function vU(A, B) {
  let Q = HN6(A) ? A : zN6(B || M1().cwd(), A);
  if (!M1().existsSync(Q)) {
    throw new Error(`Path "${Q}" does not exist`);
  }
  let Z = M1().realpathSync(Q);
  oo0(Z);
  J1("tengu_shell_set_cwd", {
    success: true
  });
}