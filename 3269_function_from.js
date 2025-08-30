static from(A) {
    if (A instanceof this) {
      return A;
    } else {
      return new this(A);
    }
  }