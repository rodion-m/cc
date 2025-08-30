class iJA {
  cache = new Map();
  maxCacheSize = 1000;
  readFile(A) {
    let B = M1();
    let Q;
    try {
      Q = B.statSync(A);
    } catch (W) {
      this.cache.delete(A);
      throw W;
    }
    let Z = A;
    let G = this.cache.get(Z);
    if (G && G.mtime === Q.mtimeMs) {
      return {
        content: G.content,
        encoding: G.encoding
      };
    }
    let Y = RJ(A);
    let I = B.readFileSync(A, {
      encoding: Y
    }).replaceAll(`\r
`, `
`);
    this.cache.set(Z, {
      content: I,
      encoding: Y,
      mtime: Q.mtimeMs
    });
    if (this.cache.size > this.maxCacheSize) {
      let W = this.cache.keys().next().value;
      if (W) {
        this.cache.delete(W);
      }
    }
    return {
      content: I,
      encoding: Y
    };
  }
  clear() {
    this.cache.clear();
  }
  invalidate(A) {
    this.cache.delete(A);
  }
  getStats() {
    return {
      size: this.cache.size,
      entries: Array.from(this.cache.keys())
    };
  }
}