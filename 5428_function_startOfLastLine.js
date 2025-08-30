startOfLastLine() {
    let A = this.text.lastIndexOf(`
`);
    if (A === -1) {
      return this.startOfLine();
    }
    return new _5(this.measuredText, A + 1, 0);
  }