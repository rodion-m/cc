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