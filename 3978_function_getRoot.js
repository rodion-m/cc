getRoot(A) {
    A = uQ9(A.toUpperCase());
    if (A === this.root.name) {
      return this.root;
    }
    for (let [B, Q] of Object.entries(this.roots)) {
      if (this.sameRoot(A, B)) {
        return this.roots[A] = Q;
      }
    }
    return this.roots[A] = new NQ1(A, this).root;
  }