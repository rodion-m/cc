get length() {
    return this.text.length + (this.endsWithNewline ? 1 : 0);
  }