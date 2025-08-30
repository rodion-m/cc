backspace() {
    if (this.isAtStart()) {
      return this;
    }
    return this.left().modifyText(this);
  }