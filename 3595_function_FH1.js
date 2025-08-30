function FH1(A) {
  if (!A) {
    return false;
  }
  let B = A.toLowerCase().trim();
  return ["0", "false", "no", "off"].includes(B);
}