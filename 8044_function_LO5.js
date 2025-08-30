function LO5(A) {
  if (!A) {
    return;
  }
  for (let B = A.length - 1; B >= 0; B--) {
    let Q = A[B];
    if (Q?.type === "setMode") {
      return Q.mode;
    }
  }
  return;
}