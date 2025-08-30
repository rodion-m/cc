function UuB(A, B) {
  if (!B || !A.trim()) {
    return A;
  }
  let Q = new RegExp(B, "i");
  return A.split(`
`).filter(Y => Q.test(Y)).join(`
`);
}