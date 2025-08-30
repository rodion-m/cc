right() {
    if (this.offset >= this.text.length) {
      return this;
    }
    let A = this.measuredText.nextOffset(this.offset);
    return new _5(this.measuredText, Math.min(A, this.text.length));
  }