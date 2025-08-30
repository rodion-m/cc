class OQ0 extends j94 {
    dispatch() {
      throw new Error("not implemented");
    }
    close() {
      throw new Error("not implemented");
    }
    destroy() {
      throw new Error("not implemented");
    }
    compose(...A) {
      let B = Array.isArray(A[0]) ? A[0] : A;
      let Q = this.dispatch.bind(this);
      for (let Z of B) {
        if (Z == null) {
          continue;
        }
        if (typeof Z !== "function") {
          throw new TypeError(`invalid interceptor, expected function received ${typeof Z}`);
        }
        Q = Z(Q);
        if (Q == null || typeof Q !== "function" || Q.length !== 2) {
          throw new TypeError("invalid interceptor");
        }
      }
      return new inA(this, Q);
    }
  }