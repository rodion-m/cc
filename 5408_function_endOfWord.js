endOfWord() {
    let A = this;
    if (A.isOverWordChar() && (!A.right().isOverWordChar() || A.right().isAtEnd())) {
      A = A.right();
      return A.endOfWord();
    }
    if (!A.isOverWordChar()) {
      A = A.nextWord();
    }
    while (A.right().isOverWordChar() && !A.isAtEnd()) {
      A = A.right();
    }
    return A;
  }