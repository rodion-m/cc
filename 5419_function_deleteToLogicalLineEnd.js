deleteToLogicalLineEnd() {
    if (this.text[this.offset] === `
`) {
      return this.modifyText(this.right());
    }
    return this.modifyText(this.endOfLogicalLine());
  }