emitted(A) {
    return new Promise((B, Q) => {
      eQ(this, Qt, true, "f");
      if (A !== "error") {
        this.once("error", Q);
      }
      this.once(A, B);
    });
  }