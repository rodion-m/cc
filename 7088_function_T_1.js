async function T_1() {
  let A = E4();
  setTimeout(() => A.abort(), 5000);
  let B = await Q2("npm", ["view", `${{
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.PACKAGE_URL}@latest`, "version"], {
    abortSignal: A.signal
  });
  if (B.code !== 0) {
    x1(`npm view failed with code ${B.code}`);
    if (B.stderr) {
      x1(`npm stderr: ${B.stderr.trim()}`);
    } else {
      x1("npm stderr: (empty)");
    }
    if (B.stdout) {
      x1(`npm stdout: ${B.stdout.trim()}`);
    }
    return null;
  }
  return B.stdout.trim();
}