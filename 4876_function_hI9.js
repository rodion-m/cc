function hI9(A) {
  let B = 0;
  let Q = 0;
  for (let Z = 0; Z < A.length; Z++) {
    if (A[Z] === `
`) {
      if (Z > 0 && A[Z - 1] === "\r") {
        B++;
      } else {
        Q++;
      }
    }
  }
  if (B > Q) {
    return "CRLF";
  } else {
    return "LF";
  }
}