(A, B) => {
    if (typeof A !== "number") {
      throw new TypeError("The `x` argument is required");
    }
    let Q = "";
    if (A < 0) {
      Q += "[" + -A + "D";
    } else if (A > 0) {
      Q += "[" + A + "C";
    }
    if (B < 0) {
      Q += "[" + -B + "A";
    } else if (B > 0) {
      Q += "[" + B + "B";
    }
    return Q;
  }