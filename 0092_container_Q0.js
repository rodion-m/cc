class $Q0 {
    node = null;
    insert(A, B) {
      if (this.node === null) {
        this.node = new Sa(A, B, 0);
      } else {
        this.node.add(A, B);
      }
    }
    lookup(A) {
      return this.node?.search(A)?.value ?? null;
    }
  }