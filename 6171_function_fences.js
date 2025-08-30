fences(A) {
    let B = this.rules.block.fences.exec(A);
    if (B) {
      let Q = B[0];
      let Z = aL6(Q, B[3] || "", this.rules);
      return {
        type: "code",
        raw: Q,
        lang: B[2] ? B[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : B[2],
        text: Z
      };
    }
  }