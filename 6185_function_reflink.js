reflink(A, B) {
    let Q;
    if ((Q = this.rules.inline.reflink.exec(A)) || (Q = this.rules.inline.nolink.exec(A))) {
      let Z = (Q[2] || Q[1]).replace(this.rules.other.multipleSpaceGlobal, " ");
      let G = B[Z.toLowerCase()];
      if (!G) {
        let Y = Q[0].charAt(0);
        return {
          type: "text",
          raw: Y,
          text: Y
        };
      }
      return bo2(Q, G, Q[0], this.lexer, this.rules);
    }
  }