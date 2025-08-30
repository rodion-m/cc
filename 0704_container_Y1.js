class _Y1 {
  alreadyRendered = {};
  async renderStatic(A) {
    for (let B in A) {
      if (!this.alreadyRendered[B] && A[B]) {
        await kY1(A[B]);
        this.alreadyRendered[B] = true;
      }
    }
  }
  reset() {
    this.alreadyRendered = {};
  }
}