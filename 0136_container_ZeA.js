class ZeA extends JG4 {
    #A = null;
    #B = null;
    #Q = null;
    #Z = null;
    #G = null;
    constructor(A, {
      origin: B,
      handler: Q,
      dispatch: Z
    }, G) {
      super(Q);
      this.#G = B;
      this.#Z = Q;
      this.#B = {
        ...G
      };
      this.#A = A;
      this.#Q = Z;
    }
    onError(A) {
      switch (A.code) {
        case "ETIMEDOUT":
        case "ECONNREFUSED":
          {
            if (this.#A.dualStack) {
              this.#A.runLookup(this.#G, this.#B, (B, Q) => {
                if (B) {
                  return this.#Z.onError(B);
                }
                let Z = {
                  ...this.#B,
                  origin: Q
                };
                this.#Q(Z, this);
              });
              return;
            }
            this.#Z.onError(A);
            return;
          }
        case "ENOTFOUND":
          this.#A.deleteRecord(this.#G);
        default:
          this.#Z.onError(A);
          break;
      }
    }
  }