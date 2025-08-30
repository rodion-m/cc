[Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }