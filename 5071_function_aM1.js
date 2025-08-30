function aM1(A) {
  try {
    let B = Ho();
    kL.setTags({
      platform: dA.platform,
      terminal: dA.terminal,
      userType: "external",
      ...hN2()
    });
    kL.setExtras({
      sessionId: i2(),
      isCI: dA.isCI,
      isTest: false,
      packageVersion: {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://docs.anthropic.com/s/claude-code",
        VERSION: "1.0.98"
      }.VERSION
    });
    kL.setUser({
      id: B.userID,
      email: B.email
    });
    kL.captureException(A);
  } catch {}
}