add(A, B, Q) {
    let Z = (B ? 2 : 0) | (Q ? 1 : 0);
    let G = this.store.get(A);
    this.store.set(A, G === undefined ? Z : Z & G);
  }