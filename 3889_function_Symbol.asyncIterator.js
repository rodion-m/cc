[Symbol.asyncIterator]() {
    this[Iz] = false;
    let A = false;
    let B = async () => {
      this.pause();
      A = true;
      return {
        value: undefined,
        done: true
      };
    };
    return {
      next: () => {
        if (A) {
          return B();
        }
        let Z = this.read();
        if (Z !== null) {
          return Promise.resolve({
            done: false,
            value: Z
          });
        }
        if (this[OR]) {
          return B();
        }
        let G;
        let Y;
        let I = F => {
          this.off("data", W);
          this.off("end", J);
          this.off(aG, X);
          B();
          Y(F);
        };
        let W = F => {
          this.off("error", I);
          this.off("end", J);
          this.off(aG, X);
          this.pause();
          G({
            value: F,
            done: !!this[OR]
          });
        };
        let J = () => {
          this.off("error", I);
          this.off("data", W);
          this.off(aG, X);
          B();
          G({
            done: true,
            value: undefined
          });
        };
        let X = () => I(new Error("stream destroyed"));
        return new Promise((F, V) => {
          Y = V;
          G = F;
          this.once(aG, X);
          this.once("error", I);
          this.once("end", J);
          this.once("data", W);
        });
      },
      throw: B,
      return: B,
      [Symbol.asyncIterator]() {
        return this;
      }
    };
  }