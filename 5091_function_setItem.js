setItem(A, B) {
    this.cache.set(A, B);
    try {
      let Q = encodeURIComponent(A);
      Va4(E81.join(Do(), Q), B, "utf8");
    } catch (Q) {
      w1(Q);
    }
  }