tablecell(A) {
    let B = this.parser.parseInline(A.tokens);
    let Q = A.header ? "th" : "td";
    return `${(A.align ? `<${Q} align="${A.align}">` : `<${Q}>`) + B}</${Q}>
`;
  }