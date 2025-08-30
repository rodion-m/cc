async function $V5() {
  try {
    if (process.env.CLAUDE_CODE_USE_BEDROCK || process.env.CLAUDE_CODE_USE_VERTEX) {
      return true;
    }
    await GB.get("https://api.anthropic.com/api/hello", {
      timeout: 5000,
      headers: {
        "Cache-Control": "no-cache"
      }
    });
    return true;
  } catch (A) {
    if (!(A instanceof $v0)) {
      return true;
    }
    return A.code !== "EHOSTUNREACH";
  }
}