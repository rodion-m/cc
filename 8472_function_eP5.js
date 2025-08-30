async function eP5(A) {
  if (!(await _z1())) {
    let Q = new nY("Git working directory is not clean. Please commit or stash your changes before using --teleport.", o1.red(`Error: Git working directory is not clean. Please commit or stash your changes before using --teleport.
`));
    if (A) {
      await A(Q);
      throw Q;
    }
    await t9(1);
  }
}