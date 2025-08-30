search(A) {
    let Q = A.indexOf(this.pattern) === -1;
    return {
      isMatch: Q,
      score: Q ? 0 : 1,
      indices: [0, A.length - 1]
    };
  }