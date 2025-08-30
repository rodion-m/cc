(__8, SR2) => {
  var {
    Writable: et4
  } = X1("stream");
  var OR2 = a81();
  var {
    BINARY_TYPES: Ae4,
    EMPTY_BUFFER: RR2,
    kStatusCode: Be4,
    kWebSocket: Qe4
  } = QP();
  var {
    concat: LI0,
    toArrayBuffer: Ze4,
    unmask: Ge4
  } = i81();
  var {
    isValidStatusCode: Ye4,
    isValidUTF8: TR2
  } = Po();
  var ZR1 = Buffer[Symbol.species];
  class PR2 extends et4 {
    constructor(A = {}) {
      super();
      this._allowSynchronousEvents = A.allowSynchronousEvents !== undefined ? A.allowSynchronousEvents : true;
      this._binaryType = A.binaryType || Ae4[0];
      this._extensions = A.extensions || {};
      this._isServer = !!A.isServer;
      this._maxPayload = A.maxPayload | 0;
      this._skipUTF8Validation = !!A.skipUTF8Validation;
      this[Qe4] = undefined;
      this._bufferedBytes = 0;
      this._buffers = [];
      this._compressed = false;
      this._payloadLength = 0;
      this._mask = undefined;
      this._fragmented = 0;
      this._masked = false;
      this._fin = false;
      this._opcode = 0;
      this._totalPayloadLength = 0;
      this._messageLength = 0;
      this._fragments = [];
      this._errored = false;
      this._loop = false;
      this._state = 0;
    }
    _write(A, B, Q) {
      if (this._opcode === 8 && this._state == 0) {
        return Q();
      }
      this._bufferedBytes += A.length;
      this._buffers.push(A);
      this.startLoop(Q);
    }
    consume(A) {
      this._bufferedBytes -= A;
      if (A === this._buffers[0].length) {
        return this._buffers.shift();
      }
      if (A < this._buffers[0].length) {
        let Q = this._buffers[0];
        this._buffers[0] = new ZR1(Q.buffer, Q.byteOffset + A, Q.length - A);
        return new ZR1(Q.buffer, Q.byteOffset, A);
      }
      let B = Buffer.allocUnsafe(A);
      do {
        let Q = this._buffers[0];
        let Z = B.length - A;
        if (A >= Q.length) {
          B.set(this._buffers.shift(), Z);
        } else {
          B.set(new Uint8Array(Q.buffer, Q.byteOffset, A), Z);
          this._buffers[0] = new ZR1(Q.buffer, Q.byteOffset + A, Q.length - A);
        }
        A -= Q.length;
      } while (A > 0);
      return B;
    }
    startLoop(A) {
      this._loop = true;
      do {
        switch (this._state) {
          case 0:
            this.getInfo(A);
            break;
          case 1:
            this.getPayloadLength16(A);
            break;
          case 2:
            this.getPayloadLength64(A);
            break;
          case 3:
            this.getMask();
            break;
          case 4:
            this.getData(A);
            break;
          case 5:
          case 6:
            this._loop = false;
            return;
        }
      } while (this._loop);
      if (!this._errored) {
        A();
      }
    }
    getInfo(A) {
      if (this._bufferedBytes < 2) {
        this._loop = false;
        return;
      }
      let B = this.consume(2);
      if ((B[0] & 48) !== 0) {
        let Z = this.createError(RangeError, "RSV2 and RSV3 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_2_3");
        A(Z);
        return;
      }
      let Q = (B[0] & 64) === 64;
      if (Q && !this._extensions[OR2.extensionName]) {
        let Z = this.createError(RangeError, "RSV1 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_1");
        A(Z);
        return;
      }
      this._fin = (B[0] & 128) === 128;
      this._opcode = B[0] & 15;
      this._payloadLength = B[1] & 127;
      if (this._opcode === 0) {
        if (Q) {
          let Z = this.createError(RangeError, "RSV1 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_1");
          A(Z);
          return;
        }
        if (!this._fragmented) {
          let Z = this.createError(RangeError, "invalid opcode 0", true, 1002, "WS_ERR_INVALID_OPCODE");
          A(Z);
          return;
        }
        this._opcode = this._fragmented;
      } else if (this._opcode === 1 || this._opcode === 2) {
        if (this._fragmented) {
          let Z = this.createError(RangeError, `invalid opcode ${this._opcode}`, true, 1002, "WS_ERR_INVALID_OPCODE");
          A(Z);
          return;
        }
        this._compressed = Q;
      } else if (this._opcode > 7 && this._opcode < 11) {
        if (!this._fin) {
          let Z = this.createError(RangeError, "FIN must be set", true, 1002, "WS_ERR_EXPECTED_FIN");
          A(Z);
          return;
        }
        if (Q) {
          let Z = this.createError(RangeError, "RSV1 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_1");
          A(Z);
          return;
        }
        if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
          let Z = this.createError(RangeError, `invalid payload length ${this._payloadLength}`, true, 1002, "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH");
          A(Z);
          return;
        }
      } else {
        let Z = this.createError(RangeError, `invalid opcode ${this._opcode}`, true, 1002, "WS_ERR_INVALID_OPCODE");
        A(Z);
        return;
      }
      if (!this._fin && !this._fragmented) {
        this._fragmented = this._opcode;
      }
      this._masked = (B[1] & 128) === 128;
      if (this._isServer) {
        if (!this._masked) {
          let Z = this.createError(RangeError, "MASK must be set", true, 1002, "WS_ERR_EXPECTED_MASK");
          A(Z);
          return;
        }
      } else if (this._masked) {
        let Z = this.createError(RangeError, "MASK must be clear", true, 1002, "WS_ERR_UNEXPECTED_MASK");
        A(Z);
        return;
      }
      if (this._payloadLength === 126) {
        this._state = 1;
      } else if (this._payloadLength === 127) {
        this._state = 2;
      } else {
        this.haveLength(A);
      }
    }
    getPayloadLength16(A) {
      if (this._bufferedBytes < 2) {
        this._loop = false;
        return;
      }
      this._payloadLength = this.consume(2).readUInt16BE(0);
      this.haveLength(A);
    }
    getPayloadLength64(A) {
      if (this._bufferedBytes < 8) {
        this._loop = false;
        return;
      }
      let B = this.consume(8);
      let Q = B.readUInt32BE(0);
      if (Q > Math.pow(2, 21) - 1) {
        let Z = this.createError(RangeError, "Unsupported WebSocket frame: payload length > 2^53 - 1", false, 1009, "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH");
        A(Z);
        return;
      }
      this._payloadLength = Q * Math.pow(2, 32) + B.readUInt32BE(4);
      this.haveLength(A);
    }
    haveLength(A) {
      if (this._payloadLength && this._opcode < 8) {
        this._totalPayloadLength += this._payloadLength;
        if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
          let B = this.createError(RangeError, "Max payload size exceeded", false, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
          A(B);
          return;
        }
      }
      if (this._masked) {
        this._state = 3;
      } else {
        this._state = 4;
      }
    }
    getMask() {
      if (this._bufferedBytes < 4) {
        this._loop = false;
        return;
      }
      this._mask = this.consume(4);
      this._state = 4;
    }
    getData(A) {
      let B = RR2;
      if (this._payloadLength) {
        if (this._bufferedBytes < this._payloadLength) {
          this._loop = false;
          return;
        }
        B = this.consume(this._payloadLength);
        if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
          Ge4(B, this._mask);
        }
      }
      if (this._opcode > 7) {
        this.controlMessage(B, A);
        return;
      }
      if (this._compressed) {
        this._state = 5;
        this.decompress(B, A);
        return;
      }
      if (B.length) {
        this._messageLength = this._totalPayloadLength;
        this._fragments.push(B);
      }
      this.dataMessage(A);
    }
    decompress(A, B) {
      this._extensions[OR2.extensionName].decompress(A, this._fin, (Z, G) => {
        if (Z) {
          return B(Z);
        }
        if (G.length) {
          this._messageLength += G.length;
          if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
            let Y = this.createError(RangeError, "Max payload size exceeded", false, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
            B(Y);
            return;
          }
          this._fragments.push(G);
        }
        this.dataMessage(B);
        if (this._state === 0) {
          this.startLoop(B);
        }
      });
    }
    dataMessage(A) {
      if (!this._fin) {
        this._state = 0;
        return;
      }
      let B = this._messageLength;
      let Q = this._fragments;
      this._totalPayloadLength = 0;
      this._messageLength = 0;
      this._fragmented = 0;
      this._fragments = [];
      if (this._opcode === 2) {
        let Z;
        if (this._binaryType === "nodebuffer") {
          Z = LI0(Q, B);
        } else if (this._binaryType === "arraybuffer") {
          Z = Ze4(LI0(Q, B));
        } else if (this._binaryType === "blob") {
          Z = new Blob(Q);
        } else {
          Z = Q;
        }
        if (this._allowSynchronousEvents) {
          this.emit("message", Z, true);
          this._state = 0;
        } else {
          this._state = 6;
          setImmediate(() => {
            this.emit("message", Z, true);
            this._state = 0;
            this.startLoop(A);
          });
        }
      } else {
        let Z = LI0(Q, B);
        if (!this._skipUTF8Validation && !TR2(Z)) {
          let G = this.createError(Error, "invalid UTF-8 sequence", true, 1007, "WS_ERR_INVALID_UTF8");
          A(G);
          return;
        }
        if (this._state === 5 || this._allowSynchronousEvents) {
          this.emit("message", Z, false);
          this._state = 0;
        } else {
          this._state = 6;
          setImmediate(() => {
            this.emit("message", Z, false);
            this._state = 0;
            this.startLoop(A);
          });
        }
      }
    }
    controlMessage(A, B) {
      if (this._opcode === 8) {
        if (A.length === 0) {
          this._loop = false;
          this.emit("conclude", 1005, RR2);
          this.end();
        } else {
          let Q = A.readUInt16BE(0);
          if (!Ye4(Q)) {
            let G = this.createError(RangeError, `invalid status code ${Q}`, true, 1002, "WS_ERR_INVALID_CLOSE_CODE");
            B(G);
            return;
          }
          let Z = new ZR1(A.buffer, A.byteOffset + 2, A.length - 2);
          if (!this._skipUTF8Validation && !TR2(Z)) {
            let G = this.createError(Error, "invalid UTF-8 sequence", true, 1007, "WS_ERR_INVALID_UTF8");
            B(G);
            return;
          }
          this._loop = false;
          this.emit("conclude", Q, Z);
          this.end();
        }
        this._state = 0;
        return;
      }
      if (this._allowSynchronousEvents) {
        this.emit(this._opcode === 9 ? "ping" : "pong", A);
        this._state = 0;
      } else {
        this._state = 6;
        setImmediate(() => {
          this.emit(this._opcode === 9 ? "ping" : "pong", A);
          this._state = 0;
          this.startLoop(B);
        });
      }
    }
    createError(A, B, Q, Z, G) {
      this._loop = false;
      this._errored = true;
      let Y = new A(Q ? `Invalid WebSocket frame: ${B}` : B);
      Error.captureStackTrace(Y, this.createError);
      Y.code = G;
      Y[Be4] = Z;
      return Y;
    }
  }
  SR2.exports = PR2;
}