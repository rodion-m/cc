space(A) {
    let B = this.rules.block.newline.exec(A);
    if (B && B[0].length > 0) {
      return {
        type: "space",
        raw: B[0]
      };
    }
  }