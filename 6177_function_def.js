def(A) {
    let B = this.rules.block.def.exec(A);
    if (B) {
      let Q = B[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " ");
      let Z = B[2] ? B[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "";
      let G = B[3] ? B[3].substring(1, B[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : B[3];
      return {
        type: "def",
        tag: Q,
        raw: B[0],
        href: Z,
        title: G
      };
    }
  }