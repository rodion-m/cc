emStrong(A, B, Q = "") {
    let Z = this.rules.inline.emStrongLDelim.exec(A);
    if (!Z) {
      return;
    }
    if (Z[3] && Q.match(this.rules.other.unicodeAlphaNumeric)) {
      return;
    }
    if (!Z[1] && !Z[2] || !Q || this.rules.inline.punctuation.exec(Q)) {
      let Y = [...Z[0]].length - 1;
      let I;
      let W;
      let J = Y;
      let X = 0;
      let F = Z[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      F.lastIndex = 0;
      B = B.slice(A.length * -1 + Y);
      while ((Z = F.exec(B)) != null) {
        I = Z[1] || Z[2] || Z[3] || Z[4] || Z[5] || Z[6];
        if (!I) {
          continue;
        }
        W = [...I].length;
        if (Z[3] || Z[4]) {
          J += W;
          continue;
        } else if (Z[5] || Z[6]) {
          if (Y % 3 && !((Y + W) % 3)) {
            X += W;
            continue;
          }
        }
        J -= W;
        if (J > 0) {
          continue;
        }
        W = Math.min(W, W + J + X);
        let V = [...Z[0]][0].length;
        let K = A.slice(0, Y + Z.index + V + W);
        if (Math.min(Y, W) % 2) {
          let z = K.slice(1, -1);
          return {
            type: "em",
            raw: K,
            text: z,
            tokens: this.lexer.inlineTokens(z)
          };
        }
        let H = K.slice(2, -2);
        return {
          type: "strong",
          raw: K,
          text: H,
          tokens: this.lexer.inlineTokens(H)
        };
      }
    }
  }