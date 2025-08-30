function wM(A) {
  if (!A) {
    return "IDE";
  }
  let B = Re[A];
  if (B) {
    return B.displayName;
  }
  return aA1(A);
}