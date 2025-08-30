getLine(A) {
    return this.wrappedLines[Math.max(0, Math.min(A, this.wrappedLines.length - 1))];
  }