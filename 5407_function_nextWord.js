nextWord() {
    let A = this;
    while (A.isOverWordChar() && !A.isAtEnd()) {
      A = A.right();
    }
    while (!A.isOverWordChar() && !A.isAtEnd()) {
      A = A.right();
    }
    return A;
  }