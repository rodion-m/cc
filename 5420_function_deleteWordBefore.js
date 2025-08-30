deleteWordBefore() {
    if (this.isAtStart()) {
      return this;
    }
    return this.prevWord().modifyText(this);
  }