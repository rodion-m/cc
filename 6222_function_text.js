text(A) {
    if ("tokens" in A && A.tokens) {
      return this.parser.parseInline(A.tokens);
    } else if ("escaped" in A && A.escaped) {
      return A.text;
    } else {
      return zM(A.text);
    }
  }