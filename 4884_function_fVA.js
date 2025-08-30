function fVA(A) {
  let B = M1();
  if (!B.existsSync(A)) {
    return true;
  }
  return B.isDirEmptySync(A);
}