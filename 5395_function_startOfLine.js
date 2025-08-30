startOfLine() {
    let {
      line: A
    } = this.getPosition();
    return new _5(this.measuredText, this.getOffset({
      line: A,
      column: 0
    }), 0);
  }