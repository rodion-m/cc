resume() {
    if (this.signal?.aborted) {
      return;
    }
    this.paused = false;
    let A = undefined;
    while (!this.paused && (A = this.#A.shift())) {
      A();
    }
  }