function bN0() {
  let A = Wb1(iB(), "todos");
  if (!M1().existsSync(A)) {
    M1().mkdirSync(A);
  }
  return A;
}