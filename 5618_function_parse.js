parse() {
    if (!this.parsedPromise) {
      this.parsedPromise = this.responsePromise.then(A => this.parseResponse(kA(this, k71, "f"), A));
    }
    return this.parsedPromise;
  }