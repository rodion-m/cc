(A, B) => {
  if (typeof A !== "number") {
    throw new TypeError("The `x` argument is required");
  }
  let Q = "";
  if (A < 0) {
    Q += L8 + -A + "D";
  } else if (A > 0) {
    Q += L8 + A + "C";
  }
  if (B < 0) {
    Q += L8 + -B + "A";
  } else if (B > 0) {
    Q += L8 + B + "B";
  }
  return Q;
}