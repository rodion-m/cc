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