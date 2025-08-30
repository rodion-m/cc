endOfWORD() {
    let A = this;
    if (!A.isOverWhitespace() && (A.right().isOverWhitespace() || A.right().isAtEnd())) {
      A = A.right();
      return A.endOfWORD();
    }
    if (A.isOverWhitespace()) {
      A = A.nextWORD();
    }
    while (!A.right().isOverWhitespace() && !A.isAtEnd()) {
      A = A.right();
    }
    return A;
  }