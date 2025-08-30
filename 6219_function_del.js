del({
    tokens: A
  }) {
    return `<del>${this.parser.parseInline(A)}</del>`;
  }