del() {
    if (this.isAtEnd()) {
      return this;
    }
    return this.modifyText(this.right());
  }