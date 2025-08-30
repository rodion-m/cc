(A = "") => B => {
  if (typeof B === "string") {
    return eFA(X6.isAbsolute(B) ? B : X6.join(A, B));
  } else {
    return B;
  }
}