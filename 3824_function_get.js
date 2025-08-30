get(A, B = {}) {
    let {
      allowStale: Q = this.allowStale,
      updateAgeOnGet: Z = this.updateAgeOnGet,
      noDeleteOnStaleGet: G = this.noDeleteOnStaleGet,
      status: Y
    } = B;
    let I = this.#X.get(A);
    if (I !== undefined) {
      let W = this.#W[I];
      let J = this.#K(W);
      if (Y) {
        this.#I(Y, I);
      }
      if (this.#$(I)) {
        if (Y) {
          Y.get = "stale";
        }
        if (!J) {
          if (!G) {
            this.#y(A, "expire");
          }
          if (Y && Q) {
            Y.returnedStale = true;
          }
          if (Q) {
            return W;
          } else {
            return undefined;
          }
        } else {
          if (Y && Q && W.__staleWhileFetching !== undefined) {
            Y.returnedStale = true;
          }
          if (Q) {
            return W.__staleWhileFetching;
          } else {
            return undefined;
          }
        }
      } else {
        if (Y) {
          Y.get = "hit";
        }
        if (J) {
          return W.__staleWhileFetching;
        }
        this.#u(I);
        if (Z) {
          this.#R(I);
        }
        return W;
      }
    } else if (Y) {
      Y.get = "miss";
    }
  }