del(A) {
    let B = this.rules.inline.del.exec(A);
    if (B) {
      return {
        type: "del",
        raw: B[0],
        text: B[2],
        tokens: this.lexer.inlineTokens(B[2])
      };
    }
  }