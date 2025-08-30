renderToolUseMessage(A) {
    if (Object.keys(A).length === 0) {
      return null;
    }
    return Object.entries(A).map(([B, Q]) => `${B}: ${JSON.stringify(Q)}`).join(", ");
  }