parse(A, B) {
    let Q = this.safeParse(A, B);
    if (Q.success) {
      return Q.data;
    }
    throw Q.error;
  }