function p40(A) {
  let B = OA2(A);
  if (B && B.severity === "error") {
    return B.message;
  }
  return null;
}