(A, B, Q) => {
  if (typeof B !== "string" && !abQ.isBuffer(B)) {
    if (Q === undefined) {
      return undefined;
    } else {
      return "";
    }
  }
  if (A.stripFinalNewline) {
    return lp1(B);
  }
  return B;
}