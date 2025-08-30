iterateSync() {
    return this.streamSync()[Symbol.iterator]();
  }