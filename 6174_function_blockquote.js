blockquote(A) {
    let B = this.rules.block.blockquote.exec(A);
    if (B) {
      let Q = r31(B[0], `
`).split(`
`);
      let Z = "";
      let G = "";
      let Y = [];
      while (Q.length > 0) {
        let I = false;
        let W = [];
        let J;
        for (J = 0; J < Q.length; J++) {
          if (this.rules.other.blockquoteStart.test(Q[J])) {
            W.push(Q[J]);
            I = true;
          } else if (!I) {
            W.push(Q[J]);
          } else {
            break;
          }
        }
        Q = Q.slice(J);
        let X = W.join(`
`);
        let F = X.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        Z = Z ? `${Z}
${X}` : X;
        G = G ? `${G}
${F}` : F;
        let V = this.lexer.state.top;
        this.lexer.state.top = true;
        this.lexer.blockTokens(F, Y, true);
        this.lexer.state.top = V;
        if (Q.length === 0) {
          break;
        }
        let K = Y.at(-1);
        if (K?.type === "code") {
          break;
        } else if (K?.type === "blockquote") {
          let H = K;
          let z = `${H.raw}
${Q.join(`
`)}`;
          let D = this.blockquote(z);
          Y[Y.length - 1] = D;
          Z = Z.substring(0, Z.length - H.raw.length) + D.raw;
          G = G.substring(0, G.length - H.text.length) + D.text;
          break;
        } else if (K?.type === "list") {
          let H = K;
          let z = `${H.raw}
${Q.join(`
`)}`;
          let D = this.list(z);
          Y[Y.length - 1] = D;
          Z = Z.substring(0, Z.length - K.raw.length) + D.raw;
          G = G.substring(0, G.length - H.raw.length) + D.raw;
          Q = z.substring(Y.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return {
        type: "blockquote",
        raw: Z,
        tokens: Y,
        text: G
      };
    }
  }