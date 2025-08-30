function NA2(A, B) {
  if (process.env.CLAUDE_CODE_SUBAGENT_MODEL) {
    return process.env.CLAUDE_CODE_SUBAGENT_MODEL;
  }
  if (!A) {
    return VL(m40);
  }
  if (A === "inherit") {
    return B;
  } else {
    return VL(A);
  }
}