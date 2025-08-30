blockTokens(A, B = [], Q = false) {
    if (this.options.pedantic) {
      A = A.replace(CV.tabCharGlobal, "    ").replace(CV.spaceLine, "");
    }
    while (A) {
      let Z;
      if (this.options.extensions?.block?.some(Y => {
        if (Z = Y.call({
          lexer: this
        }, A, B)) {
          A = A.substring(Z.raw.length);
          B.push(Z);
          return true;
        }
        return false;
      })) {
        continue;
      }
      if (Z = this.tokenizer.space(A)) {
        A = A.substring(Z.raw.length);
        let Y = B.at(-1);
        if (Z.raw.length === 1 && Y !== undefined) {
          Y.raw += `
`;
        } else {
          B.push(Z);
        }
        continue;
      }
      if (Z = this.tokenizer.code(A)) {
        A = A.substring(Z.raw.length);
        let Y = B.at(-1);
        if (Y?.type === "paragraph" || Y?.type === "text") {
          Y.raw += `
${Z.raw}`;
          Y.text += `
${Z.text}`;
          this.inlineQueue.at(-1).src = Y.text;
        } else {
          B.push(Z);
        }
        continue;
      }
      if (Z = this.tokenizer.fences(A)) {
        A = A.substring(Z.raw.length);
        B.push(Z);
        continue;
      }
      if (Z = this.tokenizer.heading(A)) {
        A = A.substring(Z.raw.length);
        B.push(Z);
        continue;
      }
      if (Z = this.tokenizer.hr(A)) {
        A = A.substring(Z.raw.length);
        B.push(Z);
        continue;
      }
      if (Z = this.tokenizer.blockquote(A)) {
        A = A.substring(Z.raw.length);
        B.push(Z);
        continue;
      }
      if (Z = this.tokenizer.list(A)) {
        A = A.substring(Z.raw.length);
        B.push(Z);
        continue;
      }
      if (Z = this.tokenizer.html(A)) {
        A = A.substring(Z.raw.length);
        B.push(Z);
        continue;
      }
      if (Z = this.tokenizer.def(A)) {
        A = A.substring(Z.raw.length);
        let Y = B.at(-1);
        if (Y?.type === "paragraph" || Y?.type === "text") {
          Y.raw += `
${Z.raw}`;
          Y.text += `
${Z.raw}`;
          this.inlineQueue.at(-1).src = Y.text;
        } else if (!this.tokens.links[Z.tag]) {
          this.tokens.links[Z.tag] = {
            href: Z.href,
            title: Z.title
          };
        }
        continue;
      }
      if (Z = this.tokenizer.table(A)) {
        A = A.substring(Z.raw.length);
        B.push(Z);
        continue;
      }
      if (Z = this.tokenizer.lheading(A)) {
        A = A.substring(Z.raw.length);
        B.push(Z);
        continue;
      }
      let G = A;
      if (this.options.extensions?.startBlock) {
        let Y = Infinity;
        let I = A.slice(1);
        let W;
        this.options.extensions.startBlock.forEach(J => {
          W = J.call({
            lexer: this
          }, I);
          if (typeof W === "number" && W >= 0) {
            Y = Math.min(Y, W);
          }
        });
        if (Y < Infinity && Y >= 0) {
          G = A.substring(0, Y + 1);
        }
      }
      if (this.state.top && (Z = this.tokenizer.paragraph(G))) {
        let Y = B.at(-1);
        if (Q && Y?.type === "paragraph") {
          Y.raw += `
${Z.raw}`;
          Y.text += `
${Z.text}`;
          this.inlineQueue.pop();
          this.inlineQueue.at(-1).src = Y.text;
        } else {
          B.push(Z);
        }
        Q = G.length !== A.length;
        A = A.substring(Z.raw.length);
        continue;
      }
      if (Z = this.tokenizer.text(A)) {
        A = A.substring(Z.raw.length);
        let Y = B.at(-1);
        if (Y?.type === "text") {
          Y.raw += `
${Z.raw}`;
          Y.text += `
${Z.text}`;
          this.inlineQueue.pop();
          this.inlineQueue.at(-1).src = Y.text;
        } else {
          B.push(Z);
        }
        continue;
      }
      if (A) {
        let Y = "Infinite loop on byte: " + A.charCodeAt(0);
        if (this.options.silent) {
          console.error(Y);
          break;
        } else {
          throw new Error(Y);
        }
      }
    }
    this.state.top = true;
    return B;
  }