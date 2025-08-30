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