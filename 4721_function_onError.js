_onError(A) {
    if (OY9(A) && !this.destroyed) {
      this.emit("warn", A);
    } else {
      this.destroy(A);
    }
  }