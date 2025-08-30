function i40(A) {
  let B = OA2(A);
  if (B && B.severity === "warning") {
    return B.message;
  }
  return null;
}