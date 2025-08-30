lheading(A) {
    let B = this.rules.block.lheading.exec(A);
    if (B) {
      return {
        type: "heading",
        raw: B[0],
        depth: B[2].charAt(0) === "=" ? 1 : 2,
        text: B[1],
        tokens: this.lexer.inline(B[1])
      };
    }
  }