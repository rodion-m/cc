async function ecB(A) {
  if (V0().numStartups < 10) {
    if (qg("cc_simple_onboarding", "show_simplified_onboarding", false)) {
      let Y = A.find(I => I.id === "new-user-warmup");
      if (Y && (await Y.isRelevant())) {
        return Y;
      }
    }
  }
  let Q = await wT5(A);
  let Z = qT5(Q);
  if (Z.length === 0) {
    return;
  }
  return NT5(Z);
}