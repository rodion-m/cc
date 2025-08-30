function tT() {
  if (process.env.ANTHROPIC_AUTH_TOKEN) {
    return {
      source: "ANTHROPIC_AUTH_TOKEN",
      hasToken: true
    };
  }
  if (process.env.CLAUDE_CODE_OAUTH_TOKEN) {
    return {
      source: "CLAUDE_CODE_OAUTH_TOKEN",
      hasToken: true
    };
  }
  if (eg()) {
    return {
      source: "apiKeyHelper",
      hasToken: true
    };
  }
  let B = ZZ();
  if (xR(B?.scopes) && B?.accessToken) {
    return {
      source: "claude.ai",
      hasToken: true
    };
  }
  return {
    source: "none",
    hasToken: false
  };
}