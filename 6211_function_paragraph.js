paragraph({
    tokens: A
  }) {
    return `<p>${this.parser.parseInline(A)}</p>
`;
  }