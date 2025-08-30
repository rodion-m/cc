prevWORD() {
    let A = this;
    if (A.left().isOverWhitespace()) {
      A = A.left();
    }
    while (A.isOverWhitespace() && !A.isAtStart()) {
      A = A.left();
    }
    if (!A.isOverWhitespace()) {
      while (!A.left().isOverWhitespace() && !A.isAtStart()) {
        A = A.left();
      }
    }
    return A;
  }