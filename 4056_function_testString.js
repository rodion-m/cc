testString(A, B, Q, Z) {
    if (!A.isNamed(B)) {
      return;
    }
    if (!Q) {
      this.matches.add(A, Z, false);
    } else {
      this.subwalks.add(A, Q);
    }
  }