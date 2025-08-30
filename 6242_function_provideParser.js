provideParser() {
    if (this.block) {
      return fU.parse;
    } else {
      return fU.parseInline;
    }
  }