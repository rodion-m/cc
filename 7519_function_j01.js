function j01(A) {
  let B = M1();
  if (!B.existsSync(A)) {
    return false;
  }
  let Q = B.statSync(A);
  return Q.isFile() && Q.size > 10485760;
}