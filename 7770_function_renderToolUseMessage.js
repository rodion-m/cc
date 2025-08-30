renderToolUseMessage({
    shell_id: A
  }) {
    if (!A) {
      return null;
    }
    return `Kill shell: ${A}`;
  }