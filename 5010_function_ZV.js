function ZV(A) {
  if (A && process.env.ANTHROPIC_API_KEY) {
    return {
      key: process.env.ANTHROPIC_API_KEY,
      source: "ANTHROPIC_API_KEY"
    };
  }
  if (I9(false)) {
    if (!process.env.ANTHROPIC_API_KEY && !process.env.CLAUDE_CODE_OAUTH_TOKEN) {
      throw new Error("ANTHROPIC_API_KEY or CLAUDE_CODE_OAUTH_TOKEN env var is required");
    }
    if (process.env.ANTHROPIC_API_KEY) {
      return {
        key: process.env.ANTHROPIC_API_KEY,
        source: "ANTHROPIC_API_KEY"
      };
    }
    return {
      key: null,
      source: "none"
    };
  }
  if (process.env.ANTHROPIC_API_KEY && V0().customApiKeyResponses?.approved?.includes(mz(process.env.ANTHROPIC_API_KEY))) {
    return {
      key: process.env.ANTHROPIC_API_KEY,
      source: "ANTHROPIC_API_KEY"
    };
  }
  let B = eg();
  if (B) {
    return {
      key: B,
      source: "apiKeyHelper"
    };
  }
  let Q = H81();
  if (Q) {
    return Q;
  }
  return {
    key: null,
    source: "none"
  };
}