isOverWordChar() {
    let A = this.text[this.offset] ?? "";
    return /\w/.test(A);
  }