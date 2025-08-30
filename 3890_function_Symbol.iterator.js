[Symbol.iterator]() {
    this[Iz] = false;
    let A = false;
    let B = () => {
      this.pause();
      this.off(hs1, B);
      this.off(aG, B);
      this.off("end", B);
      A = true;
      return {
        done: true,
        value: undefined
      };
    };
    let Q = () => {
      if (A) {
        return B();
      }
      let Z = this.read();
      if (Z === null) {
        return B();
      } else {
        return {
          done: false,
          value: Z
        };
      }
    };
    this.once("end", B);
    this.once(hs1, B);
    this.once(aG, B);
    return {
      next: Q,
      throw: B,
      return: B,
      [Symbol.iterator]() {
        return this;
      }
    };
  }