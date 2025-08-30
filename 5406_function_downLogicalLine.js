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