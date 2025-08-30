class TY0 {
  cache = new Map();
  ready = false;
  constructor() {
    try {
      if (!dN2(Do())) {
        Ja4(Do(), {
          recursive: true
        });
      }
      let A = Xa4(Do());
      for (let B of A) {
        let Q = decodeURIComponent(B);
        let Z = Fa4(E81.join(Do(), B), "utf8");
        this.cache.set(Q, Z);
      }
      this.ready = true;
    } catch (A) {
      w1(A);
      this.ready = true;
    }
  }
  isReady() {
    return this.ready;
  }
  isReadyResolver() {
    if (this.ready) {
      return Promise.resolve();
    } else {
      return null;
    }
  }
  getProviderName() {
    return "FileSystemStorageProvider";
  }
  getItem(A) {
    return this.cache.get(A) ?? null;
  }
  setItem(A, B) {
    this.cache.set(A, B);
    try {
      let Q = encodeURIComponent(A);
      Va4(E81.join(Do(), Q), B, "utf8");
    } catch (Q) {
      w1(Q);
    }
  }
  removeItem(A) {
    this.cache.delete(A);
    let B = encodeURIComponent(A);
    let Q = E81.join(Do(), B);
    if (!dN2(Q)) {
      return;
    }
    try {
      Ka4(Q);
    } catch (Z) {
      w1(Z);
    }
  }
  getAllKeys() {
    return Array.from(this.cache.keys());
  }
}