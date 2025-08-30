function y6A(A, B, Q) {
  let Z = A.indexOf(B);
  if (Z === -1) {
    return A;
  }
  let G = B.length;
  let Y = 0;
  let I = "";
  do {
    I += A.slice(Y, Z) + B + Q;
    Y = Z + G;
    Z = A.indexOf(B, Y);
  } while (Z !== -1);
  I += A.slice(Y);
  return I;
}