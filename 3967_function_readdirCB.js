readdirCB(A, B = false) {
    if (!this.canReaddir()) {
      if (B) {
        A(null, []);
      } else {
        queueMicrotask(() => A(null, []));
      }
      return;
    }
    let Q = this.children();
    if (this.calledReaddir()) {
      let G = Q.slice(0, Q.provisional);
      if (B) {
        A(null, G);
      } else {
        queueMicrotask(() => A(null, G));
      }
      return;
    }
    this.#c.push(A);
    if (this.#l) {
      return;
    }
    this.#l = true;
    let Z = this.fullpath();
    this.#A.readdir(Z, {
      withFileTypes: true
    }, (G, Y) => {
      if (G) {
        this.#f(G.code);
        Q.provisional = 0;
      } else {
        for (let I of Y) {
          this.#g(I, Q);
        }
        this.#x(Q);
      }
      this.#i(Q.slice(0, Q.provisional));
      return;
    });
  }