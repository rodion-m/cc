offsetAtDisplayWidth(A) {
    if (A <= 0) {
      return 0;
    }
    let B = 0;
    for (let Q of this.graphemes) {
      if (B + Q.width > A) {
        return Q.start;
      }
      B += Q.width;
    }
    return this.text.length;
  }