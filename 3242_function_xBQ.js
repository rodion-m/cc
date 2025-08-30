function xBQ(A) {
  let B = {};
  let Q = Object.keys(A);
  let Z;
  let G = Q.length;
  let Y;
  for (Z = 0; Z < G; Z++) {
    Y = Q[Z];
    B[Y] = A[Y];
  }
  return B;
}