search(A) {
    let B = A.endsWith(this.pattern);
    return {
      isMatch: B,
      score: B ? 0 : 1,
      indices: [A.length - this.pattern.length, A.length - 1]
    };
  }