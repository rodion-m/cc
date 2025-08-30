function nL6(A, B) {
  if (A.indexOf(B[1]) === -1) {
    return -1;
  }
  let Q = 0;
  for (let Z = 0; Z < A.length; Z++) {
    if (A[Z] === "\\") {
      Z++;
    } else if (A[Z] === B[0]) {
      Q++;
    } else if (A[Z] === B[1]) {
      Q--;
      if (Q < 0) {
        return Z;
      }
    }
  }
  return -1;
}