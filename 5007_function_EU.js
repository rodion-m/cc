function EU() {
  let A = I9(process.env.CLAUDE_CODE_USE_BEDROCK) || I9(process.env.CLAUDE_CODE_USE_VERTEX);
  let Q = (g2() || {}).apiKeyHelper;
  let Z = process.env.ANTHROPIC_AUTH_TOKEN || Q;
  let {
    source: G
  } = ZV(GC());
  return !A && !Z && G !== "ANTHROPIC_API_KEY" && G !== "apiKeyHelper";
}