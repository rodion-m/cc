walkCB3Sync(A, B, Q, Z) {
    Q = Q.filterEntries(A, B);
    let G = 1;
    let Y = () => {
      if (--G === 0) {
        Z();
      }
    };
    for (let [I, W, J] of Q.matches.entries()) {
      if (this.#Z(I)) {
        continue;
      }
      this.matchSync(I, W, J);
    }
    for (let [I, W] of Q.subwalks.entries()) {
      G++;
      this.walkCB2Sync(I, W, Q.child(), Y);
    }
    Y();
  }