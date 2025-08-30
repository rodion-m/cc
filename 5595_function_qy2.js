function qy2(A) {
  for (let Z = 0; Z < A.length - 1; Z++) {
    if (A[Z] === 10 && A[Z + 1] === 10) {
      return Z + 2;
    }
    if (A[Z] === 13 && A[Z + 1] === 13) {
      return Z + 2;
    }
    if (A[Z] === 13 && A[Z + 1] === 10 && Z + 3 < A.length && A[Z + 2] === 13 && A[Z + 3] === 10) {
      return Z + 4;
    }
  }
  return -1;
}