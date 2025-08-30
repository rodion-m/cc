strong({
    tokens: A
  }) {
    return `<strong>${this.parser.parseInline(A)}</strong>`;
  }