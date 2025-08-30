function zf6(A) {
  let B = [];
  let Q = V0();
  if (A === "development") {
    return B;
  }
  if (A === "native") {
    let I = (process.env.PATH || "").split(Vf6);
    let W = ue();
    let J = Dm(W, ".local", "bin");
    let X = J;
    if (JQ() === "windows") {
      X = J.split(S_1.sep).join(P_1.sep);
    }
    if (!I.some(V => {
      let K = V;
      if (JQ() === "windows") {
        K = V.split(S_1.sep).join(P_1.sep);
      }
      return K === X || V === "~/.local/bin" || V === "$HOME/.local/bin";
    })) {
      if (JQ() === "windows") {
        let K = J.split(P_1.sep).join(S_1.sep);
        B.push({
          issue: `${K} is not in your PATH`,
          fix: `Add it by running: setx PATH "%PATH%;${K}" or add it through System Properties > Environment Variables`
        });
      } else {
        B.push({
          issue: "~/.local/bin is not in your PATH",
          fix: "Add export PATH=\"$HOME/.local/bin:$PATH\" to your shell configuration file (e.g., ~/.bashrc, ~/.zshrc)"
        });
      }
    }
  }
  if (A === "npm-local" && Q.installMethod !== "local") {
    B.push({
      issue: `Running from local installation but config install method is '${Q.installMethod}'`,
      fix: "Run claude migrate-installer to fix configuration"
    });
  }
  if (A === "native" && Q.installMethod !== "native") {
    B.push({
      issue: `Running native installation but config install method is '${Q.installMethod}'`,
      fix: "Run claude install to update configuration"
    });
  }
  if (A === "npm-global" && E_()) {
    B.push({
      issue: "Local installation exists but not being used",
      fix: "Consider using local installation: claude migrate-installer"
    });
  }
  let Z = SY0();
  let G = aN2();
  if (A === "npm-local") {
    if (Z && !G) {
      B.push({
        issue: "Local installation not accessible",
        fix: `Alias exists but points to invalid target: ${Z}. Update alias: alias claude="~/.claude/local/claude"`
      });
    } else if (!Z) {
      B.push({
        issue: "Local installation not accessible",
        fix: "Create alias: alias claude=\"~/.claude/local/claude\""
      });
    }
  }
  return B;
}