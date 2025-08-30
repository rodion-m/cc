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