function WY9(A) {
  let B = "";
  for (let Q = 0; Q < A.length; Q++) {
    if (!IY9.has(A[Q])) {
      B += "\\";
    }
    B += A[Q];
  }
  return B;
}