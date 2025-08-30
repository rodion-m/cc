(v_8, kR2) => {
  var {
    Duplex: x_8
  } = X1("stream");
  var {
    randomFillSync: Ie4
  } = X1("crypto");
  var jR2 = a81();
  var {
    EMPTY_BUFFER: We4,
    kWebSocket: Je4,
    NOOP: Xe4
  } = QP();
  var {
    isBlob: So,
    isValidStatusCode: Fe4
  } = Po();
  var {
    mask: yR2,
    toBuffer: Xu
  } = i81();
  var NU = Symbol("kByteLength");
  var Ve4 = Buffer.alloc(4);
  var Fu;
  var jo = 8192;
  var Yw = 0;
  var Ke4 = 1;
  var He4 = 2;
  class P_ {
    constructor(A, B, Q) {
      this._extensions = B || {};
      if (Q) {
        this._generateMask = Q;
        this._maskBuffer = Buffer.alloc(4);
      }
      this._socket = A;
      this._firstFragment = true;
      this._compress = false;
      this._bufferedBytes = 0;
      this._queue = [];
      this._state = Yw;
      this.onerror = Xe4;
      this[Je4] = undefined;
    }
    static frame(A, B) {
      let Q;
      let Z = false;
      let G = 2;
      let Y = false;
      if (B.mask) {
        Q = B.maskBuffer || Ve4;
        if (B.generateMask) {
          B.generateMask(Q);
        } else {
          if (jo === 8192) {
            if (Fu === undefined) {
              Fu = Buffer.alloc(8192);
            }
            Ie4(Fu, 0, 8192);
            jo = 0;
          }
          Q[0] = Fu[jo++];
          Q[1] = Fu[jo++];
          Q[2] = Fu[jo++];
          Q[3] = Fu[jo++];
        }
        Y = (Q[0] | Q[1] | Q[2] | Q[3]) === 0;
        G = 6;
      }
      let I;
      if (typeof A === "string") {
        if ((!B.mask || Y) && B[NU] !== undefined) {
          I = B[NU];
        } else {
          A = Buffer.from(A);
          I = A.length;
        }
      } else {
        I = A.length;
        Z = B.mask && B.readOnly && !Y;
      }
      let W = I;
      if (I >= 65536) {
        G += 8;
        W = 127;
      } else if (I > 125) {
        G += 2;
        W = 126;
      }
      let J = Buffer.allocUnsafe(Z ? I + G : G);
      J[0] = B.fin ? B.opcode | 128 : B.opcode;
      if (B.rsv1) {
        J[0] |= 64;
      }
      J[1] = W;
      if (W === 126) {
        J.writeUInt16BE(I, 2);
      } else if (W === 127) {
        J[2] = J[3] = 0;
        J.writeUIntBE(I, 4, 6);
      }
      if (!B.mask) {
        return [J, A];
      }
      J[1] |= 128;
      J[G - 4] = Q[0];
      J[G - 3] = Q[1];
      J[G - 2] = Q[2];
      J[G - 1] = Q[3];
      if (Y) {
        return [J, A];
      }
      if (Z) {
        yR2(A, Q, J, G, I);
        return [J];
      }
      yR2(A, Q, A, 0, I);
      return [J, A];
    }
    close(A, B, Q, Z) {
      let G;
      if (A === undefined) {
        G = We4;
      } else if (typeof A !== "number" || !Fe4(A)) {
        throw new TypeError("First argument must be a valid error code number");
      } else if (B === undefined || !B.length) {
        G = Buffer.allocUnsafe(2);
        G.writeUInt16BE(A, 0);
      } else {
        let I = Buffer.byteLength(B);
        if (I > 123) {
          throw new RangeError("The message must not be greater than 123 bytes");
        }
        G = Buffer.allocUnsafe(2 + I);
        G.writeUInt16BE(A, 0);
        if (typeof B === "string") {
          G.write(B, 2);
        } else {
          G.set(B, 2);
        }
      }
      let Y = {
        [NU]: G.length,
        fin: true,
        generateMask: this._generateMask,
        mask: Q,
        maskBuffer: this._maskBuffer,
        opcode: 8,
        readOnly: false,
        rsv1: false
      };
      if (this._state !== Yw) {
        this.enqueue([this.dispatch, G, false, Y, Z]);
      } else {
        this.sendFrame(P_.frame(G, Y), Z);
      }
    }
    ping(A, B, Q) {
      let Z;
      let G;
      if (typeof A === "string") {
        Z = Buffer.byteLength(A);
        G = false;
      } else if (So(A)) {
        Z = A.size;
        G = false;
      } else {
        A = Xu(A);
        Z = A.length;
        G = Xu.readOnly;
      }
      if (Z > 125) {
        throw new RangeError("The data size must not be greater than 125 bytes");
      }
      let Y = {
        [NU]: Z,
        fin: true,
        generateMask: this._generateMask,
        mask: B,
        maskBuffer: this._maskBuffer,
        opcode: 9,
        readOnly: G,
        rsv1: false
      };
      if (So(A)) {
        if (this._state !== Yw) {
          this.enqueue([this.getBlobData, A, false, Y, Q]);
        } else {
          this.getBlobData(A, false, Y, Q);
        }
      } else if (this._state !== Yw) {
        this.enqueue([this.dispatch, A, false, Y, Q]);
      } else {
        this.sendFrame(P_.frame(A, Y), Q);
      }
    }
    pong(A, B, Q) {
      let Z;
      let G;
      if (typeof A === "string") {
        Z = Buffer.byteLength(A);
        G = false;
      } else if (So(A)) {
        Z = A.size;
        G = false;
      } else {
        A = Xu(A);
        Z = A.length;
        G = Xu.readOnly;
      }
      if (Z > 125) {
        throw new RangeError("The data size must not be greater than 125 bytes");
      }
      let Y = {
        [NU]: Z,
        fin: true,
        generateMask: this._generateMask,
        mask: B,
        maskBuffer: this._maskBuffer,
        opcode: 10,
        readOnly: G,
        rsv1: false
      };
      if (So(A)) {
        if (this._state !== Yw) {
          this.enqueue([this.getBlobData, A, false, Y, Q]);
        } else {
          this.getBlobData(A, false, Y, Q);
        }
      } else if (this._state !== Yw) {
        this.enqueue([this.dispatch, A, false, Y, Q]);
      } else {
        this.sendFrame(P_.frame(A, Y), Q);
      }
    }
    send(A, B, Q) {
      let Z = this._extensions[jR2.extensionName];
      let G = B.binary ? 2 : 1;
      let Y = B.compress;
      let I;
      let W;
      if (typeof A === "string") {
        I = Buffer.byteLength(A);
        W = false;
      } else if (So(A)) {
        I = A.size;
        W = false;
      } else {
        A = Xu(A);
        I = A.length;
        W = Xu.readOnly;
      }
      if (this._firstFragment) {
        this._firstFragment = false;
        if (Y && Z && Z.params[Z._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
          Y = I >= Z._threshold;
        }
        this._compress = Y;
      } else {
        Y = false;
        G = 0;
      }
      if (B.fin) {
        this._firstFragment = true;
      }
      let J = {
        [NU]: I,
        fin: B.fin,
        generateMask: this._generateMask,
        mask: B.mask,
        maskBuffer: this._maskBuffer,
        opcode: G,
        readOnly: W,
        rsv1: Y
      };
      if (So(A)) {
        if (this._state !== Yw) {
          this.enqueue([this.getBlobData, A, this._compress, J, Q]);
        } else {
          this.getBlobData(A, this._compress, J, Q);
        }
      } else if (this._state !== Yw) {
        this.enqueue([this.dispatch, A, this._compress, J, Q]);
      } else {
        this.dispatch(A, this._compress, J, Q);
      }
    }
    getBlobData(A, B, Q, Z) {
      this._bufferedBytes += Q[NU];
      this._state = He4;
      A.arrayBuffer().then(G => {
        if (this._socket.destroyed) {
          let I = new Error("The socket was closed while the blob was being read");
          process.nextTick(OI0, this, I, Z);
          return;
        }
        this._bufferedBytes -= Q[NU];
        let Y = Xu(G);
        if (!B) {
          this._state = Yw;
          this.sendFrame(P_.frame(Y, Q), Z);
          this.dequeue();
        } else {
          this.dispatch(Y, B, Q, Z);
        }
      }).catch(G => {
        process.nextTick(ze4, this, G, Z);
      });
    }
    dispatch(A, B, Q, Z) {
      if (!B) {
        this.sendFrame(P_.frame(A, Q), Z);
        return;
      }
      let G = this._extensions[jR2.extensionName];
      this._bufferedBytes += Q[NU];
      this._state = Ke4;
      G.compress(A, Q.fin, (Y, I) => {
        if (this._socket.destroyed) {
          let W = new Error("The socket was closed while data was being compressed");
          OI0(this, W, Z);
          return;
        }
        this._bufferedBytes -= Q[NU];
        this._state = Yw;
        Q.readOnly = false;
        this.sendFrame(P_.frame(I, Q), Z);
        this.dequeue();
      });
    }
    dequeue() {
      while (this._state === Yw && this._queue.length) {
        let A = this._queue.shift();
        this._bufferedBytes -= A[3][NU];
        Reflect.apply(A[0], this, A.slice(1));
      }
    }
    enqueue(A) {
      this._bufferedBytes += A[3][NU];
      this._queue.push(A);
    }
    sendFrame(A, B) {
      if (A.length === 2) {
        this._socket.cork();
        this._socket.write(A[0]);
        this._socket.write(A[1], B);
        this._socket.uncork();
      } else {
        this._socket.write(A[0], B);
      }
    }
  }
  kR2.exports = P_;
  function OI0(A, B, Q) {
    if (typeof Q === "function") {
      Q(B);
    }
    for (let Z = 0; Z < A._queue.length; Z++) {
      let G = A._queue[Z];
      let Y = G[G.length - 1];
      if (typeof Y === "function") {
        Y(B);
      }
    }
  }
  function ze4(A, B, Q) {
    OI0(A, B, Q);
    A.onerror(B);
  }
}