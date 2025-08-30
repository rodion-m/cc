hr(A) {
    let B = this.rules.block.hr.exec(A);
    if (B) {
      return {
        type: "hr",
        raw: r31(B[0], `
`)
      };
    }
  }