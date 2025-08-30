A => {
    this.onerror?.(A instanceof Error ? A : new Error("Failed to process message"));
  }