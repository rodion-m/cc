has(A) {
    let {
      items: B
    } = this;
    if (!B) {
      return;
    }
    return B.has(A);
  }