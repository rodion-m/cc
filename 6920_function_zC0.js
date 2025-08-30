function zC0(A) {
  let B = Ub6[A];
  let Q = process.env[A];
  if (Q === undefined) {
    return B;
  }
  return Q === "true";
}