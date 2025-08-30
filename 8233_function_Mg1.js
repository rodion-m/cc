function Mg1(A, B = {
  ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
  PACKAGE_URL: "@anthropic-ai/claude-code",
  README_URL: "https://docs.anthropic.com/s/claude-code",
  VERSION: "1.0.98"
}.VERSION) {
  let [Q, Z] = IcB.useState(() => YcB(B));
  if (!A) {
    return null;
  }
  let G = YcB(A);
  if (G !== Q) {
    Z(G);
    return G;
  }
  return null;
}