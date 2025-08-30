() => {
    let {
      source: A
    } = ZV(false);
    let B = tT();
    return A !== "none" && B.source !== "none" && (A !== "apiKeyHelper" || B.source !== "apiKeyHelper");
  }