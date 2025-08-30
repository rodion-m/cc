nextWORD() {
    let A = this;
    while (!A.isOverWhitespace() && !A.isAtEnd()) {
      A = A.right();
    }
    while (A.isOverWhitespace() && !A.isAtEnd()) {
      A = A.right();
    }
    return A;
  }