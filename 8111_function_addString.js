_addString(A, B) {
    if (!ED(A) || PT0(A)) {
      return;
    }
    let Q = {
      v: A,
      i: B,
      n: this.norm.get(A)
    };
    this.records.push(Q);
  }