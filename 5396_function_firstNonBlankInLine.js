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