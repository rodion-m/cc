#_(A) {
    let B = this;
    for (let Q of A) {
      B = B.child(Q);
    }
    return B;
  }