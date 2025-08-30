renderToolUseMessage(A) {
    if (A?.filter) {
      return `Reading shell output (filtered: ${A.filter})`;
    }
    return "Reading shell output";
  }