function jT2(A) {
  if (zR1.has(A)) {
    return A;
  }
  if (mI0.has(A)) {
    return mI0.get(A);
  }
  if (A.startsWith(DR1)) {
    return j16;
  }
  A = A.slice(2);
  if (A.includes(";")) {
    A = A[0] + "0";
  }
  let B = wZ.codes.get(parseInt(A, 10));
  if (B) {
    return wZ.color.ansi(B);
  } else {
    return wZ.reset.open;
  }
}