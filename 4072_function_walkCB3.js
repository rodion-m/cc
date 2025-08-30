walkCB3(A, B, Q, Z) {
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
      G++;
      this.match(I, W, J).then(() => Y());
    }
    for (let [I, W] of Q.subwalks.entries()) {
      G++;
      this.walkCB2(I, W, Q.child(), Y);
    }
    Y();
  }