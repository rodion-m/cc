class kw1 {
    cookies = null;
    constructor(A) {
      if (A instanceof kw1) {
        this[QI] = new Map(A[QI]);
        this[Nz] = A[Nz];
        this.cookies = A.cookies === null ? null : [...A.cookies];
      } else {
        this[QI] = new Map(A);
        this[Nz] = null;
      }
    }
    contains(A, B) {
      return this[QI].has(B ? A : A.toLowerCase());
    }
    clear() {
      this[QI].clear();
      this[Nz] = null;
      this.cookies = null;
    }
    append(A, B, Q) {
      this[Nz] = null;
      let Z = Q ? A : A.toLowerCase();
      let G = this[QI].get(Z);
      if (G) {
        let Y = Z === "cookie" ? "; " : ", ";
        this[QI].set(Z, {
          name: G.name,
          value: `${G.value}${Y}${B}`
        });
      } else {
        this[QI].set(Z, {
          name: A,
          value: B
        });
      }
      if (Z === "set-cookie") {
        (this.cookies ??= []).push(B);
      }
    }
    set(A, B, Q) {
      this[Nz] = null;
      let Z = Q ? A : A.toLowerCase();
      if (Z === "set-cookie") {
        this.cookies = [B];
      }
      this[QI].set(Z, {
        name: A,
        value: B
      });
    }
    delete(A, B) {
      this[Nz] = null;
      if (!B) {
        A = A.toLowerCase();
      }
      if (A === "set-cookie") {
        this.cookies = null;
      }
      this[QI].delete(A);
    }
    get(A, B) {
      return this[QI].get(B ? A : A.toLowerCase())?.value ?? null;
    }
    *[Symbol.iterator]() {
      for (let {
        0: A,
        1: {
          value: B
        }
      } of this[QI]) {
        yield [A, B];
      }
    }
    get entries() {
      let A = {};
      if (this[QI].size !== 0) {
        for (let {
          name: B,
          value: Q
        } of this[QI].values()) {
          A[B] = Q;
        }
      }
      return A;
    }
    rawValues() {
      return this[QI].values();
    }
    get entriesList() {
      let A = [];
      if (this[QI].size !== 0) {
        for (let {
          0: B,
          1: {
            name: Q,
            value: Z
          }
        } of this[QI]) {
          if (B === "set-cookie") {
            for (let G of this.cookies) {
              A.push([Q, G]);
            }
          } else {
            A.push([Q, Z]);
          }
        }
      }
      return A;
    }
    toSortedArray() {
      let A = this[QI].size;
      let B = new Array(A);
      if (A <= 32) {
        if (A === 0) {
          return B;
        }
        let Q = this[QI][Symbol.iterator]();
        let Z = Q.next().value;
        B[0] = [Z[0], Z[1].value];
        J40(Z[1].value !== null);
        for (let G = 1, Y = 0, I = 0, W = 0, J = 0, X, F; G < A; ++G) {
          F = Q.next().value;
          X = B[G] = [F[0], F[1].value];
          J40(X[1] !== null);
          W = 0;
          I = G;
          while (W < I) {
            J = W + (I - W >> 1);
            if (B[J][0] <= X[0]) {
              W = J + 1;
            } else {
              I = J;
            }
          }
          if (G !== J) {
            Y = G;
            while (Y > W) {
              B[Y] = B[--Y];
            }
            B[W] = X;
          }
        }
        if (!Q.next().done) {
          throw new TypeError("Unreachable");
        }
        return B;
      } else {
        let Q = 0;
        for (let {
          0: Z,
          1: {
            value: G
          }
        } of this[QI]) {
          B[Q++] = [Z, G];
          J40(G !== null);
        }
        return B.sort(FeA);
      }
    }
  }