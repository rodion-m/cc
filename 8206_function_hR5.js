function hR5(A, B) {
  let Q = Math.min(A.length, B.length);
  let Z = 0;
  while (Z < Q && A[Z] === B[Z]) {
    Z++;
  }
  return A.substring(0, Z);
}