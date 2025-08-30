class jt {
    constructor() {
      this[sF0] = "";
      let A = arguments[0];
      let B = arguments[1];
      let Q = [];
      let Z = 0;
      if (A) {
        let Y = A;
        let I = Number(Y.length);
        for (let W = 0; W < I; W++) {
          let J = Y[W];
          let X;
          if (J instanceof Buffer) {
            X = J;
          } else if (ArrayBuffer.isView(J)) {
            X = Buffer.from(J.buffer, J.byteOffset, J.byteLength);
          } else if (J instanceof ArrayBuffer) {
            X = Buffer.from(J);
          } else if (J instanceof jt) {
            X = J[NP];
          } else {
            X = Buffer.from(typeof J === "string" ? J : String(J));
          }
          Z += X.length;
          Q.push(X);
        }
      }
      this[NP] = Buffer.concat(Q);
      let G = B && B.type !== undefined && String(B.type).toLowerCase();
      if (G && !/[^\u0020-\u007E]/.test(G)) {
        this[sF0] = G;
      }
    }
    get size() {
      return this[NP].length;
    }
    get type() {
      return this[sF0];
    }
    text() {
      return Promise.resolve(this[NP].toString());
    }
    arrayBuffer() {
      let A = this[NP];
      let B = A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength);
      return Promise.resolve(B);
    }
    stream() {
      let A = new WC6();
      A._read = function () {};
      A.push(this[NP]);
      A.push(null);
      return A;
    }
    toString() {
      return "[object Blob]";
    }
    slice() {
      let A = this.size;
      let B = arguments[0];
      let Q = arguments[1];
      let Z;
      let G;
      if (B === undefined) {
        Z = 0;
      } else if (B < 0) {
        Z = Math.max(A + B, 0);
      } else {
        Z = Math.min(B, A);
      }
      if (Q === undefined) {
        G = A;
      } else if (Q < 0) {
        G = Math.max(A + Q, 0);
      } else {
        G = Math.min(Q, A);
      }
      let Y = Math.max(G - Z, 0);
      let W = this[NP].slice(Z, Z + Y);
      let J = new jt([], {
        type: arguments[2]
      });
      J[NP] = W;
      return J;
    }
  }