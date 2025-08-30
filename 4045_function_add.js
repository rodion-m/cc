add(A, B) {
    if (!A.canReaddir()) {
      return;
    }
    let Q = this.store.get(A);
    if (Q) {
      if (!Q.find(Z => Z.globString() === B.globString())) {
        Q.push(B);
      }
    } else {
      this.store.set(A, [B]);
    }
  }