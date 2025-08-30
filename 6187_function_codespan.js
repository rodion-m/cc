codespan(A) {
    let B = this.rules.inline.code.exec(A);
    if (B) {
      let Q = B[2].replace(this.rules.other.newLineCharGlobal, " ");
      let Z = this.rules.other.nonSpaceChar.test(Q);
      let G = this.rules.other.startingSpaceChar.test(Q) && this.rules.other.endingSpaceChar.test(Q);
      if (Z && G) {
        Q = Q.substring(1, Q.length - 1);
      }
      return {
        type: "codespan",
        raw: B[0],
        text: Q
      };
    }
  }