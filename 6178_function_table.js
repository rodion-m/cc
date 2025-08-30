table(A) {
    let B = this.rules.block.table.exec(A);
    if (!B) {
      return;
    }
    if (!this.rules.other.tableDelimiter.test(B[2])) {
      return;
    }
    let Q = vo2(B[1]);
    let Z = B[2].replace(this.rules.other.tableAlignChars, "").split("|");
    let G = B[3]?.trim() ? B[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [];
    let Y = {
      type: "table",
      raw: B[0],
      header: [],
      align: [],
      rows: []
    };
    if (Q.length !== Z.length) {
      return;
    }
    for (let I of Z) {
      if (this.rules.other.tableAlignRight.test(I)) {
        Y.align.push("right");
      } else if (this.rules.other.tableAlignCenter.test(I)) {
        Y.align.push("center");
      } else if (this.rules.other.tableAlignLeft.test(I)) {
        Y.align.push("left");
      } else {
        Y.align.push(null);
      }
    }
    for (let I = 0; I < Q.length; I++) {
      Y.header.push({
        text: Q[I],
        tokens: this.lexer.inline(Q[I]),
        header: true,
        align: Y.align[I]
      });
    }
    for (let I of G) {
      Y.rows.push(vo2(I, Y.header.length).map((W, J) => {
        return {
          text: W,
          tokens: this.lexer.inline(W),
          header: false,
          align: Y.align[J]
        };
      }));
    }
    return Y;
  }