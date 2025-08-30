function Fy0(A, B, Q, Z, G) {
  if (A === B) {
    return true;
  }
  if (A == null || B == null || !kI(A) && !kI(B)) {
    return A !== A && B !== B;
  }
  return Xy0(A, B, Q, Z, Fy0, G);
}