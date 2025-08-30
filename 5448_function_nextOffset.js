nextOffset(A) {
    let B = this.graphemes.find(Q => A >= Q.start && A < Q.end);
    if (B) {
      return B.end;
    }
    for (let Q of this.graphemes) {
      if (Q.start > A) {
        return Q.start;
      }
    }
    return this.text.length;
  }