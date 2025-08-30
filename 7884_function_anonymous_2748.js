() => {
    let {
      source: A
    } = ZV(false);
    return !!H81() && (A === "ANTHROPIC_API_KEY" || A === "apiKeyHelper");
  }