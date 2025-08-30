prevWord() {
    let A = this;
    if (!A.left().isOverWordChar()) {
      A = A.left();
    }
    while (!A.isOverWordChar() && !A.isAtStart()) {
      A = A.left();
    }
    if (A.isOverWordChar()) {
      while (A.left().isOverWordChar() && !A.isAtStart()) {
        A = A.left();
      }
    }
    return A;
  }