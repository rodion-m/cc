function Ts(A) {
  let {
    permissionMode: B,
    mainLoopModel: Q,
    exceeds200kTokens: Z = false
  } = A;
  if (Uq1() === "opusplan") {
    if (B !== "plan" || Z) {
      return gk();
    }
  }
  return Q;
}