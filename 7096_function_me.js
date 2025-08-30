async function me() {
  let A = Cm();
  let B = {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.VERSION ? {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.VERSION : "unknown";
  let Q = await Kf6();
  let Z = wo2();
  let G = await Hf6();
  let Y = zf6(A);
  let I = V0();
  let W = I.installMethod || "not set";
  let J = I.autoUpdates !== undefined ? I.autoUpdates.toString() : "default (true)";
  let X = null;
  if (A === "npm-global") {
    X = (await lC0()).hasPermissions;
    if (!X && !Vo()) {
      Y.push({
        issue: "Insufficient permissions for auto-updates",
        fix: ["Run: sudo chown -R $USER:$(id -gn) $(npm -g config get prefix)or use `claude migrate-installer` to migrate to local installation"].join(" ")
      });
    }
  }
  let F = y8A();
  let V = {
    working: F.working ?? true,
    mode: F.mode,
    systemPath: F.mode === "system" ? F.path : null
  };
  return {
    installationType: A,
    version: B,
    installationPath: Q,
    invokedBinary: Z,
    configInstallMethod: W,
    configAutoUpdates: J,
    hasUpdatePermissions: X,
    multipleInstallations: G,
    warnings: Y,
    ripgrepStatus: V
  };
}