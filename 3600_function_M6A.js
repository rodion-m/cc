function M6A(A) {
  if (A?.startsWith("claude-3-5-haiku")) {
    return process.env.VERTEX_REGION_CLAUDE_3_5_HAIKU || LR();
  }
  if (A?.startsWith("claude-3-5-sonnet")) {
    return process.env.VERTEX_REGION_CLAUDE_3_5_SONNET || LR();
  }
  if (A?.startsWith("claude-3-7-sonnet")) {
    return process.env.VERTEX_REGION_CLAUDE_3_7_SONNET || LR();
  }
  if (A?.startsWith("claude-opus-4-1")) {
    return process.env.VERTEX_REGION_CLAUDE_4_1_OPUS || LR();
  }
  if (A?.startsWith("claude-opus-4")) {
    return process.env.VERTEX_REGION_CLAUDE_4_0_OPUS || LR();
  }
  if (A?.startsWith("claude-sonnet-4")) {
    return process.env.VERTEX_REGION_CLAUDE_4_0_SONNET || LR();
  }
  return LR();
}