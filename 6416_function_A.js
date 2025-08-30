function A(B, Q, Z) {
    if (Z.comparator) {
      return Z.comparator(B, Q);
    } else {
      return B === Q || Z.ignoreCase && B.toLowerCase() === Q.toLowerCase();
    }
  }