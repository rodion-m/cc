deleteWordAfter() {
    if (this.isAtEnd()) {
      return this;
    }
    return this.modifyText(this.nextWord());
  }