br(A) {
    let B = this.rules.inline.br.exec(A);
    if (B) {
      return {
        type: "br",
        raw: B[0]
      };
    }
  }