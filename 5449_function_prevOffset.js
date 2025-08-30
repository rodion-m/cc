prevOffset(A) {
    let B = 0;
    for (let Q of this.graphemes) {
      if (Q.start >= A) {
        return B;
      }
      B = Q.start;
    }
    return B;
  }