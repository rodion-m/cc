function bD0(A) {
  if (!A) {
    return false;
  }
  let B = Re[A];
  return B && B.ideKind === "vscode";
}