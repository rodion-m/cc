link(A) {
    let B = this.rules.inline.link.exec(A);
    if (B) {
      let Q = B[2].trim();
      if (!this.options.pedantic && this.rules.other.startAngleBracket.test(Q)) {
        if (!this.rules.other.endAngleBracket.test(Q)) {
          return;
        }
        let Y = r31(Q.slice(0, -1), "\\");
        if ((Q.length - Y.length) % 2 === 0) {
          return;
        }
      } else {
        let Y = nL6(B[2], "()");
        if (Y > -1) {
          let W = (B[0].indexOf("!") === 0 ? 5 : 4) + B[1].length + Y;
          B[2] = B[2].substring(0, Y);
          B[0] = B[0].substring(0, W).trim();
          B[3] = "";
        }
      }
      let Z = B[2];
      let G = "";
      if (this.options.pedantic) {
        let Y = this.rules.other.pedanticHrefTitle.exec(Z);
        if (Y) {
          Z = Y[1];
          G = Y[3];
        }
      } else {
        G = B[3] ? B[3].slice(1, -1) : "";
      }
      Z = Z.trim();
      if (this.rules.other.startAngleBracket.test(Z)) {
        if (this.options.pedantic && !this.rules.other.endAngleBracket.test(Q)) {
          Z = Z.slice(1);
        } else {
          Z = Z.slice(1, -1);
        }
      }
      return bo2(B, {
        href: Z ? Z.replace(this.rules.inline.anyPunctuation, "$1") : Z,
        title: G ? G.replace(this.rules.inline.anyPunctuation, "$1") : G
      }, B[0], this.lexer, this.rules);
    }
  }