provideLexer() {
    if (this.block) {
      return UV.lex;
    } else {
      return UV.lexInline;
    }
  }