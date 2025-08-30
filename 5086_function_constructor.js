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