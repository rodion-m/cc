html(A) {
    let B = this.rules.block.html.exec(A);
    if (B) {
      return {
        type: "html",
        block: true,
        raw: B[0],
        pre: B[1] === "pre" || B[1] === "script" || B[1] === "style",
        text: B[0]
      };
    }
  }