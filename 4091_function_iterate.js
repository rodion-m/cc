iterate() {
    return this.stream()[Symbol.asyncIterator]();
  }