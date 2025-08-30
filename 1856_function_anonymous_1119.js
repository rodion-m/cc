(Cw8, M02) => {
  var {
    Writable: bW4
  } = X1("node:stream");
  var fW4 = X1("node:assert");
  var {
    parserStates: lK,
    opcodes: Es,
    states: hW4,
    emptyBuffer: z02,
    sentCloseFrameState: D02
  } = zg();
  var {
    kReadyState: gW4,
    kSentClose: C02,
    kResponse: U02,
    kReceivedClose: E02
  } = x61();
  var {
    channels: Wq1
  } = ya();
  var {
    isValidStatusCode: uW4,
    isValidOpcode: mW4,
    failWebsocketConnection: dC,
    websocketMessageReceived: $02,
    utf8Decode: dW4,
    isControlFrame: w02,
    isTextBinaryFrame: b40,
    isContinuationFrame: cW4
  } = f61();
  var {
    WebsocketFrameSend: q02
  } = Qq1();
  var {
    closeWebSocketConnection: N02
  } = v40();
  var {
    PerMessageDeflate: lW4
  } = H02();
  class L02 extends bW4 {
    #A = [];
    #B = 0;
    #Q = false;
    #Z = lK.INFO;
    #G = {};
    #J = [];
    #Y;
    constructor(A, B) {
      super();
      this.ws = A;
      this.#Y = B == null ? new Map() : B;
      if (this.#Y.has("permessage-deflate")) {
        this.#Y.set("permessage-deflate", new lW4(B));
      }
    }
    _write(A, B, Q) {
      this.#A.push(A);
      this.#B += A.length;
      this.#Q = true;
      this.run(Q);
    }
    run(A) {
      while (this.#Q) {
        if (this.#Z === lK.INFO) {
          if (this.#B < 2) {
            return A();
          }
          let B = this.consume(2);
          let Q = (B[0] & 128) !== 0;
          let Z = B[0] & 15;
          let G = (B[1] & 128) === 128;
          let Y = !Q && Z !== Es.CONTINUATION;
          let I = B[1] & 127;
          let W = B[0] & 64;
          let J = B[0] & 32;
          let X = B[0] & 16;
          if (!mW4(Z)) {
            dC(this.ws, "Invalid opcode received");
            return A();
          }
          if (G) {
            dC(this.ws, "Frame cannot be masked");
            return A();
          }
          if (W !== 0 && !this.#Y.has("permessage-deflate")) {
            dC(this.ws, "Expected RSV1 to be clear.");
            return;
          }
          if (J !== 0 || X !== 0) {
            dC(this.ws, "RSV1, RSV2, RSV3 must be clear");
            return;
          }
          if (Y && !b40(Z)) {
            dC(this.ws, "Invalid frame type was fragmented.");
            return;
          }
          if (b40(Z) && this.#J.length > 0) {
            dC(this.ws, "Expected continuation frame");
            return;
          }
          if (this.#G.fragmented && Y) {
            dC(this.ws, "Fragmented frame exceeded 125 bytes.");
            return;
          }
          if ((I > 125 || Y) && w02(Z)) {
            dC(this.ws, "Control frame either too large or fragmented");
            return;
          }
          if (cW4(Z) && this.#J.length === 0 && !this.#G.compressed) {
            dC(this.ws, "Unexpected continuation frame");
            return;
          }
          if (I <= 125) {
            this.#G.payloadLength = I;
            this.#Z = lK.READ_DATA;
          } else if (I === 126) {
            this.#Z = lK.PAYLOADLENGTH_16;
          } else if (I === 127) {
            this.#Z = lK.PAYLOADLENGTH_64;
          }
          if (b40(Z)) {
            this.#G.binaryType = Z;
            this.#G.compressed = W !== 0;
          }
          this.#G.opcode = Z;
          this.#G.masked = G;
          this.#G.fin = Q;
          this.#G.fragmented = Y;
        } else if (this.#Z === lK.PAYLOADLENGTH_16) {
          if (this.#B < 2) {
            return A();
          }
          let B = this.consume(2);
          this.#G.payloadLength = B.readUInt16BE(0);
          this.#Z = lK.READ_DATA;
        } else if (this.#Z === lK.PAYLOADLENGTH_64) {
          if (this.#B < 8) {
            return A();
          }
          let B = this.consume(8);
          let Q = B.readUInt32BE(0);
          if (Q > 2147483647) {
            dC(this.ws, "Received payload length > 2^31 bytes.");
            return;
          }
          let Z = B.readUInt32BE(4);
          this.#G.payloadLength = (Q << 8) + Z;
          this.#Z = lK.READ_DATA;
        } else if (this.#Z === lK.READ_DATA) {
          if (this.#B < this.#G.payloadLength) {
            return A();
          }
          let B = this.consume(this.#G.payloadLength);
          if (w02(this.#G.opcode)) {
            this.#Q = this.parseControlFrame(B);
            this.#Z = lK.INFO;
          } else if (!this.#G.compressed) {
            this.#J.push(B);
            if (!this.#G.fragmented && this.#G.fin) {
              let Q = Buffer.concat(this.#J);
              $02(this.ws, this.#G.binaryType, Q);
              this.#J.length = 0;
            }
            this.#Z = lK.INFO;
          } else {
            this.#Y.get("permessage-deflate").decompress(B, this.#G.fin, (Q, Z) => {
              if (Q) {
                N02(this.ws, 1007, Q.message, Q.message.length);
                return;
              }
              this.#J.push(Z);
              if (!this.#G.fin) {
                this.#Z = lK.INFO;
                this.#Q = true;
                this.run(A);
                return;
              }
              $02(this.ws, this.#G.binaryType, Buffer.concat(this.#J));
              this.#Q = true;
              this.#Z = lK.INFO;
              this.#J.length = 0;
              this.run(A);
            });
            this.#Q = false;
            break;
          }
        }
      }
    }
    consume(A) {
      if (A > this.#B) {
        throw new Error("Called consume() before buffers satiated.");
      } else if (A === 0) {
        return z02;
      }
      if (this.#A[0].length === A) {
        this.#B -= this.#A[0].length;
        return this.#A.shift();
      }
      let B = Buffer.allocUnsafe(A);
      let Q = 0;
      while (Q !== A) {
        let Z = this.#A[0];
        let {
          length: G
        } = Z;
        if (G + Q === A) {
          B.set(this.#A.shift(), Q);
          break;
        } else if (G + Q > A) {
          B.set(Z.subarray(0, A - Q), Q);
          this.#A[0] = Z.subarray(A - Q);
          break;
        } else {
          B.set(this.#A.shift(), Q);
          Q += Z.length;
        }
      }
      this.#B -= A;
      return B;
    }
    parseCloseBody(A) {
      fW4(A.length !== 1);
      let B;
      if (A.length >= 2) {
        B = A.readUInt16BE(0);
      }
      if (B !== undefined && !uW4(B)) {
        return {
          code: 1002,
          reason: "Invalid status code",
          error: true
        };
      }
      let Q = A.subarray(2);
      if (Q[0] === 239 && Q[1] === 187 && Q[2] === 191) {
        Q = Q.subarray(3);
      }
      try {
        Q = dW4(Q);
      } catch {
        return {
          code: 1007,
          reason: "Invalid UTF-8",
          error: true
        };
      }
      return {
        code: B,
        reason: Q,
        error: false
      };
    }
    parseControlFrame(A) {
      let {
        opcode: B,
        payloadLength: Q
      } = this.#G;
      if (B === Es.CLOSE) {
        if (Q === 1) {
          dC(this.ws, "Received close frame with a 1-byte body.");
          return false;
        }
        this.#G.closeInfo = this.parseCloseBody(A);
        if (this.#G.closeInfo.error) {
          let {
            code: Z,
            reason: G
          } = this.#G.closeInfo;
          N02(this.ws, Z, G, G.length);
          dC(this.ws, G);
          return false;
        }
        if (this.ws[C02] !== D02.SENT) {
          let Z = z02;
          if (this.#G.closeInfo.code) {
            Z = Buffer.allocUnsafe(2);
            Z.writeUInt16BE(this.#G.closeInfo.code, 0);
          }
          let G = new q02(Z);
          this.ws[U02].socket.write(G.createFrame(Es.CLOSE), Y => {
            if (!Y) {
              this.ws[C02] = D02.SENT;
            }
          });
        }
        this.ws[gW4] = hW4.CLOSING;
        this.ws[E02] = true;
        return false;
      } else if (B === Es.PING) {
        if (!this.ws[E02]) {
          let Z = new q02(A);
          this.ws[U02].socket.write(Z.createFrame(Es.PONG));
          if (Wq1.ping.hasSubscribers) {
            Wq1.ping.publish({
              payload: A
            });
          }
        }
      } else if (B === Es.PONG) {
        if (Wq1.pong.hasSubscribers) {
          Wq1.pong.publish({
            payload: A
          });
        }
      }
      return true;
    }
    get closingInfo() {
      return this.#G.closeInfo;
    }
  }
  M02.exports = {
    ByteParser: L02
  };
}