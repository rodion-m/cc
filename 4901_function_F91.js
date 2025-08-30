function F91(A = "") {
  let B = iB();
  let Z = !process.env.CLAUDE_CONFIG_DIR ? "" : `-${gI9("sha256").update(B).digest("hex").substring(0, 8)}`;
  return `Claude Code${A}${Z}`;
}