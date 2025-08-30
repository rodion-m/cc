renderToolUseMessage({
    description: A,
    prompt: B,
    subagent_type: Q
  }, {
    theme: Z,
    verbose: G
  }) {
    if (!A || !B) {
      return null;
    }
    if (G) {
      return `Task: ${A}${Q ? ` (using ${Q} agent)` : ""}

Prompt: ${YX(B, Z)}`;
    }
    return A;
  }