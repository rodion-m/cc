async function IG1() {
  if (!Wf6()) {
    w1(new Error("Another process is currently installing an update"));
    J1("tengu_auto_updater_lock_contention", {
      pid: process.pid,
      currentVersion: {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://docs.anthropic.com/s/claude-code",
        VERSION: "1.0.98"
      }.VERSION
    });
    return "in_progress";
  }
  try {
    Ff6();
    if (!dA.isRunningWithBun() && dA.isNpmFromWindowsPath()) {
      w1(new Error("Windows NPM detected in WSL environment"));
      J1("tengu_auto_updater_windows_npm_in_wsl", {
        currentVersion: {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://docs.anthropic.com/s/claude-code",
          VERSION: "1.0.98"
        }.VERSION
      });
      console.error(`
Error: Windows NPM detected in WSL

You're running Claude Code in WSL but using the Windows NPM installation from /mnt/c/.
This configuration is not supported for updates.

To fix this issue:
  1. Install Node.js within your Linux distribution: e.g. sudo apt install nodejs npm
  2. Make sure Linux NPM is in your PATH before the Windows version
  3. Try updating again with 'claude update'
`);
      return "install_failed";
    }
    let {
      hasPermissions: A
    } = await lC0();
    if (!A) {
      return "no_permissions";
    }
    let B = dA.isRunningWithBun() ? "bun" : "npm";
    let Q = await Q2(B, ["install", "-g", {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://docs.anthropic.com/s/claude-code",
      VERSION: "1.0.98"
    }.PACKAGE_URL]);
    if (Q.code !== 0) {
      w1(new Error(`Failed to install new version of claude: ${Q.stdout} ${Q.stderr}`));
      return "install_failed";
    }
    return "success";
  } finally {
    Jf6();
  }
}