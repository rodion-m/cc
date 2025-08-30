eject(A) {
    if (this.handlers[A]) {
      this.handlers[A] = null;
    }
  }