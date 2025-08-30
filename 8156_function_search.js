search(A) {
    let B = !A.endsWith(this.pattern);
    return {
      isMatch: B,
      score: B ? 0 : 1,
      indices: [0, A.length - 1]
    };
  }