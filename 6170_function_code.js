code(A) {
    let B = this.rules.block.code.exec(A);
    if (B) {
      let Q = B[0].replace(this.rules.other.codeRemoveIndent, "");
      return {
        type: "code",
        raw: B[0],
        codeBlockStyle: "indented",
        text: !this.options.pedantic ? r31(Q, `
`) : Q
      };
    }
  }