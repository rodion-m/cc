function cf1(A, B = {
  ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
  PACKAGE_URL: "@anthropic-ai/claude-code",
  README_URL: "https://docs.anthropic.com/s/claude-code",
  VERSION: "1.0.98"
}.VERSION) {
  if (A !== B || !DI1()) {
    XO0().catch(G => w1(G instanceof Error ? G : new Error("Failed to fetch changelog")));
  }
  let Q = HU5(B, A);
  return {
    hasReleaseNotes: Q.length > 0,
    releaseNotes: Q
  };
}