function KS5() {
  let A = dA.platform === "win32";
  let B = OpB();
  if (A) {
    return RpB(B, ".local", "bin", "claude.exe").replace(/\//g, "\\");
  }
  return "~/.local/bin/claude";
}