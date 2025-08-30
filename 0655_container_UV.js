class UV {
  tokens;
  options;
  state;
  tokenizer;
  inlineQueue;
  constructor(A) {
    this.tokens = [];
    this.tokens.links = Object.create(null);
    this.options = A || lu;
    this.options.tokenizer = this.options.tokenizer || new e31();
    this.tokenizer = this.options.tokenizer;
    this.tokenizer.options = this.options;
    this.tokenizer.lexer = this;
    this.inlineQueue = [];
    this.state = {
      inLink: false,
      inRawBlock: false,
      top: true
    };
    let B = {
      other: CV,
      block: dj1.normal,
      inline: s31.normal
    };
    if (this.options.pedantic) {
      B.block = dj1.pedantic;
      B.inline = s31.pedantic;
    } else if (this.options.gfm) {
      B.block = dj1.gfm;
      if (this.options.breaks) {
        B.inline = s31.breaks;
      } else {
        B.inline = s31.gfm;
      }
    }
    this.tokenizer.rules = B;
  }
  static get rules() {
    return {
      block: dj1,
      inline: s31
    };
  }
  static lex(A, B) {
    return new UV(B).lex(A);
  }
  static lexInline(A, B) {
    return new UV(B).inlineTokens(A);
  }
  lex(A) {
    A = A.replace(CV.carriageReturn, `
`);
    this.blockTokens(A, this.tokens);
    for (let B = 0; B < this.inlineQueue.length; B++) {
      let Q = this.inlineQueue[B];
      this.inlineTokens(Q.src, Q.tokens);
    }
    this.inlineQueue = [];
    return this.tokens;
  }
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
  inline(A, B = []) {
    this.inlineQueue.push({
      src: A,
      tokens: B
    });
    return B;
  }
  inlineTokens(A, B = []) {
    let Q = A;
    let Z = null;
    if (this.tokens.links) {
      let I = Object.keys(this.tokens.links);
      if (I.length > 0) {
        while ((Z = this.tokenizer.rules.inline.reflinkSearch.exec(Q)) != null) {
          if (I.includes(Z[0].slice(Z[0].lastIndexOf("[") + 1, -1))) {
            Q = Q.slice(0, Z.index) + "[" + "a".repeat(Z[0].length - 2) + "]" + Q.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex);
          }
        }
      }
    }
    while ((Z = this.tokenizer.rules.inline.blockSkip.exec(Q)) != null) {
      Q = Q.slice(0, Z.index) + "[" + "a".repeat(Z[0].length - 2) + "]" + Q.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
    }
    while ((Z = this.tokenizer.rules.inline.anyPunctuation.exec(Q)) != null) {
      Q = Q.slice(0, Z.index) + "++" + Q.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
    }
    let G = false;
    let Y = "";
    while (A) {
      if (!G) {
        Y = "";
      }
      G = false;
      let I;
      if (this.options.extensions?.inline?.some(J => {
        if (I = J.call({
          lexer: this
        }, A, B)) {
          A = A.substring(I.raw.length);
          B.push(I);
          return true;
        }
        return false;
      })) {
        continue;
      }
      if (I = this.tokenizer.escape(A)) {
        A = A.substring(I.raw.length);
        B.push(I);
        continue;
      }
      if (I = this.tokenizer.tag(A)) {
        A = A.substring(I.raw.length);
        B.push(I);
        continue;
      }
      if (I = this.tokenizer.link(A)) {
        A = A.substring(I.raw.length);
        B.push(I);
        continue;
      }
      if (I = this.tokenizer.reflink(A, this.tokens.links)) {
        A = A.substring(I.raw.length);
        let J = B.at(-1);
        if (I.type === "text" && J?.type === "text") {
          J.raw += I.raw;
          J.text += I.text;
        } else {
          B.push(I);
        }
        continue;
      }
      if (I = this.tokenizer.emStrong(A, Q, Y)) {
        A = A.substring(I.raw.length);
        B.push(I);
        continue;
      }
      if (I = this.tokenizer.codespan(A)) {
        A = A.substring(I.raw.length);
        B.push(I);
        continue;
      }
      if (I = this.tokenizer.br(A)) {
        A = A.substring(I.raw.length);
        B.push(I);
        continue;
      }
      if (I = this.tokenizer.del(A)) {
        A = A.substring(I.raw.length);
        B.push(I);
        continue;
      }
      if (I = this.tokenizer.autolink(A)) {
        A = A.substring(I.raw.length);
        B.push(I);
        continue;
      }
      if (!this.state.inLink && (I = this.tokenizer.url(A))) {
        A = A.substring(I.raw.length);
        B.push(I);
        continue;
      }
      let W = A;
      if (this.options.extensions?.startInline) {
        let J = Infinity;
        let X = A.slice(1);
        let F;
        this.options.extensions.startInline.forEach(V => {
          F = V.call({
            lexer: this
          }, X);
          if (typeof F === "number" && F >= 0) {
            J = Math.min(J, F);
          }
        });
        if (J < Infinity && J >= 0) {
          W = A.substring(0, J + 1);
        }
      }
      if (I = this.tokenizer.inlineText(W)) {
        A = A.substring(I.raw.length);
        if (I.raw.slice(-1) !== "_") {
          Y = I.raw.slice(-1);
        }
        G = true;
        let J = B.at(-1);
        if (J?.type === "text") {
          J.raw += I.raw;
          J.text += I.text;
        } else {
          B.push(I);
        }
        continue;
      }
      if (A) {
        let J = "Infinite loop on byte: " + A.charCodeAt(0);
        if (this.options.silent) {
          console.error(J);
          break;
        } else {
          throw new Error(J);
        }
      }
    }
    return B;
  }
}