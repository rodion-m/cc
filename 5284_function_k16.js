function k16(A, B) {
  A = A.slice(B);
  for (let Z = 1; Z < dI0.length; Z++) {
    if (A.charCodeAt(Z) !== dI0[Z]) {
      return;
    }
  }
  let Q = A.indexOf("", DR1.length);
  if (Q === -1) {
    return;
  }
  return A.slice(0, Q + 1);
}