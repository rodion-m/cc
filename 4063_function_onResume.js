onResume(A) {
    if (this.signal?.aborted) {
      return;
    }
    if (!this.paused) {
      A();
    } else {
      this.#A.push(A);
    }
  }