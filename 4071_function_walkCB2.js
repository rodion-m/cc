walkCB2(A, B, Q, Z) {
    if (this.#G(A)) {
      return Z();
    }
    if (this.signal?.aborted) {
      Z();
    }
    if (this.paused) {
      this.onResume(() => this.walkCB2(A, B, Q, Z));
      return;
    }
    Q.processPatterns(A, B);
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
    for (let I of Q.subwalkTargets()) {
      if (this.maxDepth !== Infinity && I.depth() >= this.maxDepth) {
        continue;
      }
      G++;
      let W = I.readdirCached();
      if (I.calledReaddir()) {
        this.walkCB3(I, W, Q, Y);
      } else {
        I.readdirCB((J, X) => this.walkCB3(I, X, Q, Y), true);
      }
    }
    Y();
  }