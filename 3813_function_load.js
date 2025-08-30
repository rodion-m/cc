load(A) {
    this.clear();
    for (let [B, Q] of A) {
      if (Q.start) {
        let Z = Date.now() - Q.start;
        Q.start = Gi.now() - Z;
      }
      this.set(B, Q.value, Q);
    }
  }