em({
    tokens: A
  }) {
    return `<em>${this.parser.parseInline(A)}</em>`;
  }