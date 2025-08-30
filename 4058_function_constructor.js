constructor(A, B, Q) {
    this.patterns = A;
    this.path = B;
    this.opts = Q;
    this.#Q = !Q.posix && Q.platform === "win32" ? "\\" : "/";
    this.includeChildMatches = Q.includeChildMatches !== false;
    if (Q.ignore || !this.includeChildMatches) {
      this.#B = iQ9(Q.ignore ?? [], Q);
      if (!this.includeChildMatches && typeof this.#B.add !== "function") {
        throw new Error("cannot ignore child matches, ignore lacks add() method.");
      }
    }
    this.maxDepth = Q.maxDepth || Infinity;
    if (Q.signal) {
      this.signal = Q.signal;
      this.signal.addEventListener("abort", () => {
        this.#A.length = 0;
      });
    }
  }