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