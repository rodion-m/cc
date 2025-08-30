setOptions(A) {
    this.defaults = {
      ...this.defaults,
      ...A
    };
    return this;
  }