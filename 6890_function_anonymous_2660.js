(A, B) => {
    if (typeof A !== "number") {
      throw new TypeError("The `x` argument is required");
    }
    if (typeof B !== "number") {
      return "[" + (A + 1) + "G";
    }
    return "[" + (B + 1) + ";" + (A + 1) + "H";
  }