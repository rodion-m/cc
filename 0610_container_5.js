class _5 {
  measuredText;
  selection;
  offset;
  constructor(A, B = 0, Q = 0) {
    this.measuredText = A;
    this.selection = Q;
    this.offset = Math.max(0, Math.min(this.text.length, B));
  }
  static fromText(A, B, Q = 0, Z = 0) {
    return new _5(new SP2(A, B - 1), Q, Z);
  }
  render(A, B, Q) {
    let {
      line: Z,
      column: G
    } = this.getPosition();
    return this.measuredText.getWrappedText().map((Y, I, W) => {
      let J = Y;
      if (B && I === W.length - 1) {
        let z = Math.max(0, Y.length - 6);
        J = B.repeat(z) + Y.slice(z);
      }
      if (Z !== I) {
        return J.trimEnd();
      }
      let X = this.measuredText.displayWidthToStringIndex(J, G);
      let F = Array.from(KW0.segment(J)).map(({
        segment: z,
        index: D
      }) => ({
        segment: z,
        index: D
      }));
      let V = "";
      let K = A;
      let H = "";
      for (let {
        segment: z,
        index: D
      } of F) {
        let C = D + z.length;
        if (C <= X) {
          V += z;
        } else if (D < X && C > X) {
          K = z;
        } else if (D === X) {
          K = z;
        } else {
          H += z;
        }
      }
      return V + Q(K) + H.trimEnd();
    }).join(`
`);
  }
  left() {
    if (this.offset === 0) {
      return this;
    }
    let A = this.measuredText.prevOffset(this.offset);
    return new _5(this.measuredText, A);
  }
  right() {
    if (this.offset >= this.text.length) {
      return this;
    }
    let A = this.measuredText.nextOffset(this.offset);
    return new _5(this.measuredText, Math.min(A, this.text.length));
  }
  up() {
    let {
      line: A,
      column: B
    } = this.getPosition();
    if (A === 0) {
      return this;
    }
    let Q = this.measuredText.getWrappedText()[A - 1];
    if (!Q) {
      return this;
    }
    let Z = B3(Q);
    if (B > Z) {
      let Y = this.getOffset({
        line: A - 1,
        column: Z
      });
      return new _5(this.measuredText, Y, 0);
    }
    let G = this.getOffset({
      line: A - 1,
      column: B
    });
    return new _5(this.measuredText, G, 0);
  }
  down() {
    let {
      line: A,
      column: B
    } = this.getPosition();
    if (A >= this.measuredText.lineCount - 1) {
      return this;
    }
    let Q = this.measuredText.getWrappedText()[A + 1];
    if (!Q) {
      return this;
    }
    let Z = B3(Q);
    if (B > Z) {
      let Y = this.getOffset({
        line: A + 1,
        column: Z
      });
      return new _5(this.measuredText, Y, 0);
    }
    let G = this.getOffset({
      line: A + 1,
      column: B
    });
    return new _5(this.measuredText, G, 0);
  }
  startOfLine() {
    let {
      line: A
    } = this.getPosition();
    return new _5(this.measuredText, this.getOffset({
      line: A,
      column: 0
    }), 0);
  }
  firstNonBlankInLine() {
    let {
      line: A
    } = this.getPosition();
    let Q = (this.measuredText.getWrappedText()[A] || "").match(/^\s*\S/);
    let Z = Q?.index ? Q.index + Q[0].length - 1 : 0;
    let G = this.getOffset({
      line: A,
      column: Z
    });
    return new _5(this.measuredText, G, 0);
  }
  endOfLine() {
    let {
      line: A
    } = this.getPosition();
    let B = this.measuredText.getLineLength(A);
    let Q = this.getOffset({
      line: A,
      column: B
    });
    return new _5(this.measuredText, Q, 0);
  }
  findLogicalLineStart(A = this.offset) {
    let B = this.text.lastIndexOf(`
`, A - 1);
    if (B === -1) {
      return 0;
    } else {
      return B + 1;
    }
  }
  findLogicalLineEnd(A = this.offset) {
    let B = this.text.indexOf(`
`, A);
    if (B === -1) {
      return this.text.length;
    } else {
      return B;
    }
  }
  getLogicalLineBounds() {
    return {
      start: this.findLogicalLineStart(),
      end: this.findLogicalLineEnd()
    };
  }
  createCursorWithColumn(A, B, Q) {
    let Z = B - A;
    let G = Math.min(Q, Z);
    return new _5(this.measuredText, A + G, 0);
  }
  endOfLogicalLine() {
    return new _5(this.measuredText, this.findLogicalLineEnd(), 0);
  }
  startOfLogicalLine() {
    return new _5(this.measuredText, this.findLogicalLineStart(), 0);
  }
  firstNonBlankInLogicalLine() {
    let {
      start: A,
      end: B
    } = this.getLogicalLineBounds();
    let Z = this.text.slice(A, B).match(/\S/);
    let G = A + (Z?.index ?? 0);
    return new _5(this.measuredText, G, 0);
  }
  upLogicalLine() {
    let {
      start: A
    } = this.getLogicalLineBounds();
    if (A === 0) {
      return new _5(this.measuredText, 0, 0);
    }
    let B = this.offset - A;
    let Q = A - 1;
    let Z = this.findLogicalLineStart(Q);
    return this.createCursorWithColumn(Z, Q, B);
  }
  downLogicalLine() {
    let {
      start: A,
      end: B
    } = this.getLogicalLineBounds();
    if (B >= this.text.length) {
      return new _5(this.measuredText, this.text.length, 0);
    }
    let Q = this.offset - A;
    let Z = B + 1;
    let G = this.findLogicalLineEnd(Z);
    return this.createCursorWithColumn(Z, G, Q);
  }
  nextWord() {
    let A = this;
    while (A.isOverWordChar() && !A.isAtEnd()) {
      A = A.right();
    }
    while (!A.isOverWordChar() && !A.isAtEnd()) {
      A = A.right();
    }
    return A;
  }
  endOfWord() {
    let A = this;
    if (A.isOverWordChar() && (!A.right().isOverWordChar() || A.right().isAtEnd())) {
      A = A.right();
      return A.endOfWord();
    }
    if (!A.isOverWordChar()) {
      A = A.nextWord();
    }
    while (A.right().isOverWordChar() && !A.isAtEnd()) {
      A = A.right();
    }
    return A;
  }
  prevWord() {
    let A = this;
    if (!A.left().isOverWordChar()) {
      A = A.left();
    }
    while (!A.isOverWordChar() && !A.isAtStart()) {
      A = A.left();
    }
    if (A.isOverWordChar()) {
      while (A.left().isOverWordChar() && !A.isAtStart()) {
        A = A.left();
      }
    }
    return A;
  }
  nextWORD() {
    let A = this;
    while (!A.isOverWhitespace() && !A.isAtEnd()) {
      A = A.right();
    }
    while (A.isOverWhitespace() && !A.isAtEnd()) {
      A = A.right();
    }
    return A;
  }
  endOfWORD() {
    let A = this;
    if (!A.isOverWhitespace() && (A.right().isOverWhitespace() || A.right().isAtEnd())) {
      A = A.right();
      return A.endOfWORD();
    }
    if (A.isOverWhitespace()) {
      A = A.nextWORD();
    }
    while (!A.right().isOverWhitespace() && !A.isAtEnd()) {
      A = A.right();
    }
    return A;
  }
  prevWORD() {
    let A = this;
    if (A.left().isOverWhitespace()) {
      A = A.left();
    }
    while (A.isOverWhitespace() && !A.isAtStart()) {
      A = A.left();
    }
    if (!A.isOverWhitespace()) {
      while (!A.left().isOverWhitespace() && !A.isAtStart()) {
        A = A.left();
      }
    }
    return A;
  }
  modifyText(A, B = "") {
    let Q = this.offset;
    let Z = A.offset;
    let G = this.text.slice(0, Q) + B + this.text.slice(Z);
    return _5.fromText(G, this.columns, Q + B.normalize("NFC").length);
  }
  insert(A) {
    return this.modifyText(this, A);
  }
  del() {
    if (this.isAtEnd()) {
      return this;
    }
    return this.modifyText(this.right());
  }
  backspace() {
    if (this.isAtStart()) {
      return this;
    }
    return this.left().modifyText(this);
  }
  deleteToLineStart() {
    return this.startOfLine().modifyText(this);
  }
  deleteToLineEnd() {
    if (this.text[this.offset] === `
`) {
      return this.modifyText(this.right());
    }
    return this.modifyText(this.endOfLine());
  }
  deleteToLogicalLineEnd() {
    if (this.text[this.offset] === `
`) {
      return this.modifyText(this.right());
    }
    return this.modifyText(this.endOfLogicalLine());
  }
  deleteWordBefore() {
    if (this.isAtStart()) {
      return this;
    }
    return this.prevWord().modifyText(this);
  }
  deleteWordAfter() {
    if (this.isAtEnd()) {
      return this;
    }
    return this.modifyText(this.nextWord());
  }
  isOverWordChar() {
    let A = this.text[this.offset] ?? "";
    return /\w/.test(A);
  }
  isOverWhitespace() {
    let A = this.text[this.offset] ?? "";
    return /\s/.test(A);
  }
  equals(A) {
    return this.offset === A.offset && this.measuredText === A.measuredText;
  }
  isAtStart() {
    return this.offset === 0;
  }
  isAtEnd() {
    return this.offset >= this.text.length;
  }
  startOfFirstLine() {
    return new _5(this.measuredText, 0, 0);
  }
  startOfLastLine() {
    let A = this.text.lastIndexOf(`
`);
    if (A === -1) {
      return this.startOfLine();
    }
    return new _5(this.measuredText, A + 1, 0);
  }
  get text() {
    return this.measuredText.text;
  }
  get columns() {
    return this.measuredText.columns + 1;
  }
  getPosition() {
    return this.measuredText.getPositionFromOffset(this.offset);
  }
  getOffset(A) {
    return this.measuredText.getOffsetFromPosition(A);
  }
}