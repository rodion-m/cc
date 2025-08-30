inline(A, B = []) {
    this.inlineQueue.push({
      src: A,
      tokens: B
    });
    return B;
  }