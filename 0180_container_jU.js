class jU {
    constructor(A = undefined) {
      this[zY] = Object.create(null);
      if (A instanceof jU) {
        let B = A.raw();
        let Q = Object.keys(B);
        for (let Z of Q) {
          for (let G of B[Z]) {
            this.append(Z, G);
          }
        }
        return;
      }
      if (A == null) ;else if (typeof A === "object") {
        let B = A[Symbol.iterator];
        if (B != null) {
          if (typeof B !== "function") {
            throw new TypeError("Header pairs must be iterable");
          }
          let Q = [];
          for (let Z of A) {
            if (typeof Z !== "object" || typeof Z[Symbol.iterator] !== "function") {
              throw new TypeError("Each header pair must be iterable");
            }
            Q.push(Array.from(Z));
          }
          for (let Z of Q) {
            if (Z.length !== 2) {
              throw new TypeError("Each header pair must be a name/value tuple");
            }
            this.append(Z[0], Z[1]);
          }
        } else {
          for (let Q of Object.keys(A)) {
            let Z = A[Q];
            this.append(Q, Z);
          }
        }
      } else {
        throw new TypeError("Provided initializer must be an object");
      }
    }
    get(A) {
      A = `${A}`;
      w31(A);
      let B = St(this[zY], A);
      if (B === undefined) {
        return null;
      }
      return this[zY][B].join(", ");
    }
    forEach(A, B = undefined) {
      let Q = BV0(this);
      let Z = 0;
      while (Z < Q.length) {
        var G = Q[Z];
        let Y = G[0];
        let I = G[1];
        A.call(B, I, Y, this);
        Q = BV0(this);
        Z++;
      }
    }
    set(A, B) {
      A = `${A}`;
      B = `${B}`;
      w31(A);
      Mp2(B);
      let Q = St(this[zY], A);
      this[zY][Q !== undefined ? Q : A] = [B];
    }
    append(A, B) {
      A = `${A}`;
      B = `${B}`;
      w31(A);
      Mp2(B);
      let Q = St(this[zY], A);
      if (Q !== undefined) {
        this[zY][Q].push(B);
      } else {
        this[zY][A] = [B];
      }
    }
    has(A) {
      A = `${A}`;
      w31(A);
      return St(this[zY], A) !== undefined;
    }
    delete(A) {
      A = `${A}`;
      w31(A);
      let B = St(this[zY], A);
      if (B !== undefined) {
        delete this[zY][B];
      }
    }
    raw() {
      return this[zY];
    }
    keys() {
      return rF0(this, "key");
    }
    values() {
      return rF0(this, "value");
    }
    [Symbol.iterator]() {
      return rF0(this, "key+value");
    }
  }