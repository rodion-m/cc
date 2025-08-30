findLogicalLineEnd(A = this.offset) {
    let B = this.text.indexOf(`
`, A);
    if (B === -1) {
      return this.text.length;
    } else {
      return B;
    }
  }