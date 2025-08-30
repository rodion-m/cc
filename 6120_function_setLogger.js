setLogger(A) {
    if (!A) {
      this.logCallback = null;
    } else if (typeof A !== "function") {
      throw new Error("Logger callback must be a function");
    } else {
      this.logCallback = A;
    }
    return this;
  }