async function Yu(A = "latest") {
  try {
    if (!(await jY0())) {
      return "install_failed";
    }
    let B = await P3("npm", ["install", `${{
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://docs.anthropic.com/s/claude-code",
      VERSION: "1.0.98"
    }.PACKAGE_URL}@${A}`], {
      cwd: C_,
      maxBuffer: 1000000
    });
    if (B.code !== 0) {
      w1(new Error(`Failed to install Claude CLI package: ${B.stderr}`));
      if (B.code === 190) {
        return "in_progress";
      } else {
        return "install_failed";
      }
    }
    let Q = V0();
    PA({
      ...Q,
      installMethod: "local"
    });
    return "success";
  } catch (B) {
    w1(B instanceof Error ? B : new Error(String(B)));
    return "install_failed";
  }
}