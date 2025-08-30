heading(A) {
    let B = this.rules.block.heading.exec(A);
    if (B) {
      let Q = B[2].trim();
      if (this.rules.other.endingHash.test(Q)) {
        let Z = r31(Q, "#");
        if (this.options.pedantic) {
          Q = Z.trim();
        } else if (!Z || this.rules.other.endingSpaceChar.test(Z)) {
          Q = Z.trim();
        }
      }
      return {
        type: "heading",
        raw: B[0],
        depth: B[1].length,
        text: Q,
        tokens: this.lexer.inline(Q)
      };
    }
  }