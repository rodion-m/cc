paragraph(A) {
    let B = this.rules.block.paragraph.exec(A);
    if (B) {
      let Q = B[1].charAt(B[1].length - 1) === `
` ? B[1].slice(0, -1) : B[1];
      return {
        type: "paragraph",
        raw: B[0],
        text: Q,
        tokens: this.lexer.inline(Q)
      };
    }
  }