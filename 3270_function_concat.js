static concat(A, ...B) {
    let Q = new this(A);
    B.forEach(Z => Q.set(Z));
    return Q;
  }