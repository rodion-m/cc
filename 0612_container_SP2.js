class SP2 {
  columns;
  wrappedLines;
  text;
  graphemes;
  constructor(A, B) {
    this.columns = B;
    this.text = A.normalize("NFC");
    this.graphemes = Array.from(KW0.segment(this.text)).map(({
      segment: Q,
      index: Z
    }) => ({
      grapheme: Q,
      start: Z,
      end: Z + Q.length,
      width: B3(Q)
    }));
    this.wrappedLines = this.measureWrappedText();
  }
  stringIndexToDisplayWidth(A, B) {
    if (B <= 0) {
      return 0;
    }
    if (B >= A.length) {
      return B3(A);
    }
    return B3(A.substring(0, B));
  }
  displayWidthToStringIndex(A, B) {
    if (B <= 0) {
      return 0;
    }
    if (!A) {
      return 0;
    }
    if (A === this.text) {
      return this.offsetAtDisplayWidth(B);
    }
    let Q = 0;
    let Z = 0;
    for (let {
      segment: G,
      index: Y
    } of KW0.segment(A)) {
      let I = B3(G);
      if (Q + I > B) {
        break;
      }
      Q += I;
      Z = Y + G.length;
    }
    return Z;
  }
  offsetAtDisplayWidth(A) {
    if (A <= 0) {
      return 0;
    }
    let B = 0;
    for (let Q of this.graphemes) {
      if (B + Q.width > A) {
        return Q.start;
      }
      B += Q.width;
    }
    return this.text.length;
  }
  measureWrappedText() {
    let A = d81(this.text, this.columns, {
      hard: true,
      trim: false
    });
    let B = [];
    let Q = 0;
    let Z = -1;
    let G = A.split(`
`);
    for (let Y = 0; Y < G.length; Y++) {
      let I = G[Y];
      let W = J => Y === 0 || J > 0 && this.text[J - 1] === `
`;
      if (I.length === 0) {
        Z = this.text.indexOf(`
`, Z + 1);
        if (Z !== -1) {
          let J = Z;
          let X = true;
          B.push(new xR1(I, J, W(J), true));
        } else {
          let J = this.text.length;
          B.push(new xR1(I, J, W(J), false));
        }
      } else {
        let J = this.text.indexOf(I, Q);
        if (J === -1) {
          throw new Error("Failed to find wrapped line in text");
        }
        Q = J + I.length;
        let X = J + I.length;
        let F = X < this.text.length && this.text[X] === `
`;
        if (F) {
          Z = X;
        }
        B.push(new xR1(I, J, W(J), F));
      }
    }
    return B;
  }
  getWrappedText() {
    return this.wrappedLines.map(A => A.isPrecededByNewline ? A.text : A.text.trimStart());
  }
  getWrappedLines() {
    return this.wrappedLines;
  }
  getLine(A) {
    return this.wrappedLines[Math.max(0, Math.min(A, this.wrappedLines.length - 1))];
  }
  getOffsetFromPosition(A) {
    let B = this.getLine(A.line);
    if (B.text.length === 0 && B.endsWithNewline) {
      return B.startOffset;
    }
    let Q = B.isPrecededByNewline ? 0 : B.text.length - B.text.trimStart().length;
    let Z = A.column + Q;
    let G = this.displayWidthToStringIndex(B.text, Z);
    let Y = B.startOffset + G;
    let I = B.startOffset + B.text.length;
    let W = I;
    let J = B3(B.text);
    if (B.endsWithNewline && A.column > J) {
      W = I + 1;
    }
    return Math.min(Y, W);
  }
  getLineLength(A) {
    let B = this.getLine(A);
    return B3(B.text);
  }
  getPositionFromOffset(A) {
    let B = this.wrappedLines;
    for (let G = 0; G < B.length; G++) {
      let Y = B[G];
      let I = B[G + 1];
      if (A >= Y.startOffset && (!I || A < I.startOffset)) {
        let W = A - Y.startOffset;
        let J;
        if (Y.isPrecededByNewline) {
          J = this.stringIndexToDisplayWidth(Y.text, W);
        } else {
          let X = Y.text.length - Y.text.trimStart().length;
          if (W < X) {
            J = 0;
          } else {
            let F = Y.text.trimStart();
            let V = W - X;
            J = this.stringIndexToDisplayWidth(F, V);
          }
        }
        return {
          line: G,
          column: Math.max(0, J)
        };
      }
    }
    let Q = B.length - 1;
    let Z = this.wrappedLines[Q];
    return {
      line: Q,
      column: B3(Z.text)
    };
  }
  get lineCount() {
    return this.wrappedLines.length;
  }
  nextOffset(A) {
    let B = this.graphemes.find(Q => A >= Q.start && A < Q.end);
    if (B) {
      return B.end;
    }
    for (let Q of this.graphemes) {
      if (Q.start > A) {
        return Q.start;
      }
    }
    return this.text.length;
  }
  prevOffset(A) {
    let B = 0;
    for (let Q of this.graphemes) {
      if (Q.start >= A) {
        return B;
      }
      B = Q.start;
    }
    return B;
  }
}