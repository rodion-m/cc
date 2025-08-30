function aO1(A, B, Q) {
  if (A.charAt(B) === " ") {
    return B;
  }
  let Z = Q ? 1 : -1;
  for (let G = 0; G <= 3; G++) {
    let Y = B + G * Z;
    if (A.charAt(Y) === " ") {
      return Y;
    }
  }
  return B;
}