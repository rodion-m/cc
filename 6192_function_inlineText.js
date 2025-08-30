inlineText(A) {
    let B = this.rules.inline.text.exec(A);
    if (B) {
      let Q = this.lexer.state.inRawBlock;
      return {
        type: "text",
        raw: B[0],
        text: B[0],
        escaped: Q
      };
    }
  }