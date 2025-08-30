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