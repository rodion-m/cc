heading({
    tokens: A,
    depth: B
  }) {
    return `<h${B}>${this.parser.parseInline(A)}</h${B}>
`;
  }