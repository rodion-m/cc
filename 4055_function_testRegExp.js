testRegExp(A, B, Q, Z) {
    if (!B.test(A.name)) {
      return;
    }
    if (!Q) {
      this.matches.add(A, Z, false);
    } else {
      this.subwalks.add(A, Q);
    }
  }