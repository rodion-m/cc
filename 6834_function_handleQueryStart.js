async handleQueryStart(A) {
    if (!this.initialized) {
      let B = JH(A);
      if (B) {
        this.initialize(B);
      }
    } else {
      this.reset();
    }
  }