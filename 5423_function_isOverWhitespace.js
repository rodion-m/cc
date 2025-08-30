isOverWhitespace() {
    let A = this.text[this.offset] ?? "";
    return /\s/.test(A);
  }