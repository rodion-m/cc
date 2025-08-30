async function oN2() {
  try {
    let A = ["uninstall", "-g", "--force", {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://docs.anthropic.com/s/claude-code",
      VERSION: "1.0.98"
    }.PACKAGE_URL];
    let B = await Q2("npm", A);
    if (B.code !== 0) {
      w1(new Error(`Failed to uninstall global version: ${B.stderr}`));
      return false;
    }
    return true;
  } catch (A) {
    w1(A instanceof Error ? A : new Error(String(A)));
    return false;
  }
}