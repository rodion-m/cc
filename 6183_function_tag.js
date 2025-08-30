tag(A) {
    let B = this.rules.inline.tag.exec(A);
    if (B) {
      if (!this.lexer.state.inLink && this.rules.other.startATag.test(B[0])) {
        this.lexer.state.inLink = true;
      } else if (this.lexer.state.inLink && this.rules.other.endATag.test(B[0])) {
        this.lexer.state.inLink = false;
      }
      if (!this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(B[0])) {
        this.lexer.state.inRawBlock = true;
      } else if (this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(B[0])) {
        this.lexer.state.inRawBlock = false;
      }
      return {
        type: "html",
        raw: B[0],
        inLink: this.lexer.state.inLink,
        inRawBlock: this.lexer.state.inRawBlock,
        block: false,
        text: B[0]
      };
    }
  }