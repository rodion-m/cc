renderToolUseMessage({
    url: A,
    prompt: B
  }, {
    verbose: Q
  }) {
    if (!A) {
      return null;
    }
    if (Q) {
      return `url: "${A}"${Q && B ? `, prompt: "${B}"` : ""}`;
    }
    return A;
  }