firstNonBlankInLogicalLine() {
    let {
      start: A,
      end: B
    } = this.getLogicalLineBounds();
    let Z = this.text.slice(A, B).match(/\S/);
    let G = A + (Z?.index ?? 0);
    return new _5(this.measuredText, G, 0);
  }