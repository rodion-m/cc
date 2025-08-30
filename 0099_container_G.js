class G {
      #A;
      #B;
      #Q;
      constructor(Y, I) {
        this.#A = Y;
        this.#B = I;
        this.#Q = 0;
      }
      next() {
        if (typeof this !== "object" || this === null || !(#A in this)) {
          throw new TypeError(`'next' called on an object that does not implement interface ${A} Iterator.`);
        }
        let Y = this.#Q;
        let I = this.#A[B];
        let W = I.length;
        if (Y >= W) {
          return {
            value: undefined,
            done: true
          };
        }
        let {
          [Q]: J,
          [Z]: X
        } = I[Y];
        this.#Q = Y + 1;
        let F;
        switch (this.#B) {
          case "key":
            F = J;
            break;
          case "value":
            F = X;
            break;
          case "key+value":
            F = [J, X];
            break;
        }
        return {
          value: F,
          done: false
        };
      }
    }