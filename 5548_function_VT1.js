function VT1(A) {
  let B = By2(A);
  if (B === null) {
    if (A === undefined) {
      return ["*"];
    } else {
      return [];
    }
  }
  return B;
}