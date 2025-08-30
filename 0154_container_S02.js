class S02 {
    #A = new iW4();
    #B = false;
    #Q;
    constructor(A) {
      this.#Q = A;
    }
    add(A, B, Q) {
      if (Q !== $s.blob) {
        let G = P02(A, Q);
        if (!this.#B) {
          this.#Q.write(G, B);
        } else {
          let Y = {
            promise: null,
            callback: B,
            frame: G
          };
          this.#A.push(Y);
        }
        return;
      }
      let Z = {
        promise: A.arrayBuffer().then(G => {
          Z.promise = null;
          Z.frame = P02(G, Q);
        }),
        callback: B,
        frame: null
      };
      this.#A.push(Z);
      if (!this.#B) {
        this.#Z();
      }
    }
    async #Z() {
      this.#B = true;
      let A = this.#A;
      while (!A.isEmpty()) {
        let B = A.shift();
        if (B.promise !== null) {
          await B.promise;
        }
        this.#Q.write(B.frame, B.callback);
        B.callback = B.frame = null;
      }
      this.#B = false;
    }
  }