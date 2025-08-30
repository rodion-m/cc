get(A) {
    let B = this.store.get(A);
    if (!B) {
      throw new Error("attempting to walk unknown path");
    }
    return B;
  }