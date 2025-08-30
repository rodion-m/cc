walkCB2Sync(A, B, Q, Z) {
    if (this.#G(A)) {
      return Z();
    }
    if (this.signal?.aborted) {
      Z();
    }
    if (this.paused) {
      this.onResume(() => this.walkCB2Sync(A, B, Q, Z));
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
      this.matchSync(I, W, J);
    }
    for (let I of Q.subwalkTargets()) {
      if (this.maxDepth !== Infinity && I.depth() >= this.maxDepth) {
        continue;
      }
      G++;
      let W = I.readdirSync();
      this.walkCB3Sync(I, W, Q, Y);
    }
    Y();
  }