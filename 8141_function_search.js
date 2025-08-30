search(A) {
    let B = A.startsWith(this.pattern);
    return {
      isMatch: B,
      score: B ? 0 : 1,
      indices: [0, this.pattern.length - 1]
    };
  }