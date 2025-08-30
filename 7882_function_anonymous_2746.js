() => {
    let A = tT();
    return o2() && (A.source === "ANTHROPIC_AUTH_TOKEN" || A.source === "apiKeyHelper");
  }