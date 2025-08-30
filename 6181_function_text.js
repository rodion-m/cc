text(A) {
    let B = this.rules.block.text.exec(A);
    if (B) {
      return {
        type: "text",
        raw: B[0],
        text: B[0],
        tokens: this.lexer.inline(B[0])
      };
    }
  }