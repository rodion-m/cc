left() {
    if (this.offset === 0) {
      return this;
    }
    let A = this.measuredText.prevOffset(this.offset);
    return new _5(this.measuredText, A);
  }