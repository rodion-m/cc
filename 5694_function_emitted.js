emitted(A) {
    return new Promise((B, Q) => {
      eQ(this, At, true, "f");
      if (A !== "error") {
        this.once("error", Q);
      }
      this.once(A, B);
    });
  }