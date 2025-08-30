findLogicalLineStart(A = this.offset) {
    let B = this.text.lastIndexOf(`
`, A - 1);
    if (B === -1) {
      return 0;
    } else {
      return B + 1;
    }
  }