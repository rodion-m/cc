escape(A) {
    let B = this.rules.inline.escape.exec(A);
    if (B) {
      return {
        type: "escape",
        raw: B[0],
        text: B[1]
      };
    }
  }