function LPB(A) {
  let [B, Q] = A.split("/");
  if (!B || !Q) {
    throw new Error(`Invalid repository key format: ${A}`);
  }
  return TY1(dN0, B, Q);
}