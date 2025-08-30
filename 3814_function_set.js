set(A, B, Q = {}) {
    if (B === undefined) {
      this.delete(A);
      return this;
    }
    let {
      ttl: Z = this.ttl,
      start: G,
      noDisposeOnSet: Y = this.noDisposeOnSet,
      sizeCalculation: I = this.sizeCalculation,
      status: W
    } = Q;
    let {
      noUpdateTTL: J = this.noUpdateTTL
    } = Q;
    let X = this.#v(A, B, Q.size || 0, I);
    if (this.maxEntrySize && X > this.maxEntrySize) {
      if (W) {
        W.set = "miss";
        W.maxEntrySizeExceeded = true;
      }
      this.#y(A, "set");
      return this;
    }
    let F = this.#Y === 0 ? undefined : this.#X.get(A);
    if (F === undefined) {
      F = this.#Y === 0 ? this.#H : this.#L.length !== 0 ? this.#L.pop() : this.#Y === this.#A ? this.#f(false) : this.#Y;
      this.#V[F] = A;
      this.#W[F] = B;
      this.#X.set(A, F);
      this.#U[this.#H] = F;
      this.#E[F] = this.#H;
      this.#H = F;
      this.#Y++;
      this.#x(F, X, W);
      if (W) {
        W.set = "add";
      }
      J = false;
    } else {
      this.#u(F);
      let V = this.#W[F];
      if (B !== V) {
        if (this.#N && this.#K(V)) {
          V.__abortController.abort(new Error("replaced"));
          let {
            __staleWhileFetching: K
          } = V;
          if (K !== undefined && !Y) {
            if (this.#q) {
              this.#Q?.(K, A, "set");
            }
            if (this.#D) {
              this.#C?.push([K, A, "set"]);
            }
          }
        } else if (!Y) {
          if (this.#q) {
            this.#Q?.(V, A, "set");
          }
          if (this.#D) {
            this.#C?.push([V, A, "set"]);
          }
        }
        this.#_(F);
        this.#x(F, X, W);
        this.#W[F] = B;
        if (W) {
          W.set = "replace";
          let K = V && this.#K(V) ? V.__staleWhileFetching : V;
          if (K !== undefined) {
            W.oldValue = K;
          }
        }
      } else if (W) {
        W.set = "update";
      }
    }
    if (Z !== 0 && !this.#w) {
      this.#S();
    }
    if (this.#w) {
      if (!J) {
        this.#k(F, Z, G);
      }
      if (W) {
        this.#I(W, F);
      }
    }
    if (!Y && this.#D && this.#C) {
      let V = this.#C;
      let K;
      while (K = V?.shift()) {
        this.#Z?.(...K);
      }
    }
    return this;
  }