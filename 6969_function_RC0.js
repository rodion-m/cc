function RC0(A) {
  if (A.includes("3-5")) {
    return 8192;
  }
  if (A.includes("haiku")) {
    return 8192;
  }
  let B = OK1.validate(process.env.CLAUDE_CODE_MAX_OUTPUT_TOKENS);
  if (B.status === "capped") {
    x1(`CLAUDE_CODE_MAX_OUTPUT_TOKENS ${B.message}`);
  } else if (B.status === "invalid") {
    x1(`CLAUDE_CODE_MAX_OUTPUT_TOKENS ${B.message}`);
  }
  return B.effective;
}