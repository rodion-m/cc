(Up8, qu2) => {
  var {
    defineProperty: tP1,
    getOwnPropertyDescriptor: QI6,
    getOwnPropertyNames: ZI6
  } = Object;
  var GI6 = Object.prototype.hasOwnProperty;
  var EP = (A, B) => tP1(A, "name", {
    value: B,
    configurable: true
  });
  var YI6 = (A, B) => {
    for (var Q in B) {
      tP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var II6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of ZI6(B)) {
        if (!GI6.call(A, G) && G !== Q) {
          tP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = QI6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var WI6 = A => II6(tP1({}, "__esModule", {
    value: true
  }), A);
  var Uu2 = {};
  YI6(Uu2, {
    EventStreamCodec: () => wI6,
    HeaderMarshaller: () => Eu2,
    Int64: () => oP1,
    MessageDecoderStream: () => qI6,
    MessageEncoderStream: () => NI6,
    SmithyMessageDecoderStream: () => LI6,
    SmithyMessageEncoderStream: () => MI6
  });
  qu2.exports = WI6(Uu2);
  var JI6 = rP1();
  var ku = cy();
  var oP1 = class A {
    constructor(B) {
      this.bytes = B;
      if (B.byteLength !== 8) {
        throw new Error("Int64 buffers must be exactly 8 bytes");
      }
    }
    static {
      EP(this, "Int64");
    }
    static fromNumber(B) {
      if (B > 9223372036854776000 || B < -9223372036854776000) {
        throw new Error(`${B} is too large (or, if negative, too small) to represent as an Int64`);
      }
      let Q = new Uint8Array(8);
      for (let Z = 7, G = Math.abs(Math.round(B)); Z > -1 && G > 0; Z--, G /= 256) {
        Q[Z] = G;
      }
      if (B < 0) {
        vX0(Q);
      }
      return new A(Q);
    }
    valueOf() {
      let B = this.bytes.slice(0);
      let Q = B[0] & 128;
      if (Q) {
        vX0(B);
      }
      return parseInt(ku.toHex(B), 16) * (Q ? -1 : 1);
    }
    toString() {
      return String(this.valueOf());
    }
  };
  function vX0(A) {
    for (let B = 0; B < 8; B++) {
      A[B] ^= 255;
    }
    for (let B = 7; B > -1; B--) {
      A[B]++;
      if (A[B] !== 0) {
        break;
      }
    }
  }
  EP(vX0, "negate");
  var Eu2 = class {
    constructor(A, B) {
      this.toUtf8 = A;
      this.fromUtf8 = B;
    }
    static {
      EP(this, "HeaderMarshaller");
    }
    format(A) {
      let B = [];
      for (let G of Object.keys(A)) {
        let Y = this.fromUtf8(G);
        B.push(Uint8Array.from([Y.byteLength]), Y, this.formatHeaderValue(A[G]));
      }
      let Q = new Uint8Array(B.reduce((G, Y) => G + Y.byteLength, 0));
      let Z = 0;
      for (let G of B) {
        Q.set(G, Z);
        Z += G.byteLength;
      }
      return Q;
    }
    formatHeaderValue(A) {
      switch (A.type) {
        case "boolean":
          return Uint8Array.from([A.value ? 0 : 1]);
        case "byte":
          return Uint8Array.from([2, A.value]);
        case "short":
          let B = new DataView(new ArrayBuffer(3));
          B.setUint8(0, 3);
          B.setInt16(1, A.value, false);
          return new Uint8Array(B.buffer);
        case "integer":
          let Q = new DataView(new ArrayBuffer(5));
          Q.setUint8(0, 4);
          Q.setInt32(1, A.value, false);
          return new Uint8Array(Q.buffer);
        case "long":
          let Z = new Uint8Array(9);
          Z[0] = 5;
          Z.set(A.value.bytes, 1);
          return Z;
        case "binary":
          let G = new DataView(new ArrayBuffer(3 + A.value.byteLength));
          G.setUint8(0, 6);
          G.setUint16(1, A.value.byteLength, false);
          let Y = new Uint8Array(G.buffer);
          Y.set(A.value, 3);
          return Y;
        case "string":
          let I = this.fromUtf8(A.value);
          let W = new DataView(new ArrayBuffer(3 + I.byteLength));
          W.setUint8(0, 7);
          W.setUint16(1, I.byteLength, false);
          let J = new Uint8Array(W.buffer);
          J.set(I, 3);
          return J;
        case "timestamp":
          let X = new Uint8Array(9);
          X[0] = 8;
          X.set(oP1.fromNumber(A.value.valueOf()).bytes, 1);
          return X;
        case "uuid":
          if (!UI6.test(A.value)) {
            throw new Error(`Invalid UUID received: ${A.value}`);
          }
          let F = new Uint8Array(17);
          F[0] = 9;
          F.set(ku.fromHex(A.value.replace(/\-/g, "")), 1);
          return F;
      }
    }
    parse(A) {
      let B = {};
      let Q = 0;
      while (Q < A.byteLength) {
        let Z = A.getUint8(Q++);
        let G = this.toUtf8(new Uint8Array(A.buffer, A.byteOffset + Q, Z));
        Q += Z;
        switch (A.getUint8(Q++)) {
          case 0:
            B[G] = {
              type: Cu2,
              value: true
            };
            break;
          case 1:
            B[G] = {
              type: Cu2,
              value: false
            };
            break;
          case 2:
            B[G] = {
              type: XI6,
              value: A.getInt8(Q++)
            };
            break;
          case 3:
            B[G] = {
              type: FI6,
              value: A.getInt16(Q, false)
            };
            Q += 2;
            break;
          case 4:
            B[G] = {
              type: VI6,
              value: A.getInt32(Q, false)
            };
            Q += 4;
            break;
          case 5:
            B[G] = {
              type: KI6,
              value: new oP1(new Uint8Array(A.buffer, A.byteOffset + Q, 8))
            };
            Q += 8;
            break;
          case 6:
            let Y = A.getUint16(Q, false);
            Q += 2;
            B[G] = {
              type: HI6,
              value: new Uint8Array(A.buffer, A.byteOffset + Q, Y)
            };
            Q += Y;
            break;
          case 7:
            let I = A.getUint16(Q, false);
            Q += 2;
            B[G] = {
              type: zI6,
              value: this.toUtf8(new Uint8Array(A.buffer, A.byteOffset + Q, I))
            };
            Q += I;
            break;
          case 8:
            B[G] = {
              type: DI6,
              value: new Date(new oP1(new Uint8Array(A.buffer, A.byteOffset + Q, 8)).valueOf())
            };
            Q += 8;
            break;
          case 9:
            let W = new Uint8Array(A.buffer, A.byteOffset + Q, 16);
            Q += 16;
            B[G] = {
              type: CI6,
              value: `${ku.toHex(W.subarray(0, 4))}-${ku.toHex(W.subarray(4, 6))}-${ku.toHex(W.subarray(6, 8))}-${ku.toHex(W.subarray(8, 10))}-${ku.toHex(W.subarray(10))}`
            };
            break;
          default:
            throw new Error("Unrecognized header type tag");
        }
      }
      return B;
    }
  };
  var Cu2 = "boolean";
  var XI6 = "byte";
  var FI6 = "short";
  var VI6 = "integer";
  var KI6 = "long";
  var HI6 = "binary";
  var zI6 = "string";
  var DI6 = "timestamp";
  var CI6 = "uuid";
  var UI6 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
  var EI6 = rP1();
  var $u2 = 4;
  var Bx = $u2 * 2;
  var _u = 4;
  var $I6 = Bx + _u * 2;
  function wu2({
    byteLength: A,
    byteOffset: B,
    buffer: Q
  }) {
    if (A < $I6) {
      throw new Error("Provided message too short to accommodate event stream message overhead");
    }
    let Z = new DataView(Q, B, A);
    let G = Z.getUint32(0, false);
    if (A !== G) {
      throw new Error("Reported message length does not match received message length");
    }
    let Y = Z.getUint32($u2, false);
    let I = Z.getUint32(Bx, false);
    let W = Z.getUint32(A - _u, false);
    let J = new EI6.Crc32().update(new Uint8Array(Q, B, Bx));
    if (I !== J.digest()) {
      throw new Error(`The prelude checksum specified in the message (${I}) does not match the calculated CRC32 checksum (${J.digest()})`);
    }
    J.update(new Uint8Array(Q, B + Bx, A - (Bx + _u)));
    if (W !== J.digest()) {
      throw new Error(`The message checksum (${J.digest()}) did not match the expected value of ${W}`);
    }
    return {
      headers: new DataView(Q, B + Bx + _u, Y),
      body: new Uint8Array(Q, B + Bx + _u + Y, G - Y - (Bx + _u + _u))
    };
  }
  EP(wu2, "splitMessage");
  var wI6 = class {
    static {
      EP(this, "EventStreamCodec");
    }
    constructor(A, B) {
      this.headerMarshaller = new Eu2(A, B);
      this.messageBuffer = [];
      this.isEndOfStream = false;
    }
    feed(A) {
      this.messageBuffer.push(this.decode(A));
    }
    endOfStream() {
      this.isEndOfStream = true;
    }
    getMessage() {
      let A = this.messageBuffer.pop();
      let B = this.isEndOfStream;
      return {
        getMessage() {
          return A;
        },
        isEndOfStream() {
          return B;
        }
      };
    }
    getAvailableMessages() {
      let A = this.messageBuffer;
      this.messageBuffer = [];
      let B = this.isEndOfStream;
      return {
        getMessages() {
          return A;
        },
        isEndOfStream() {
          return B;
        }
      };
    }
    encode({
      headers: A,
      body: B
    }) {
      let Q = this.headerMarshaller.format(A);
      let Z = Q.byteLength + B.byteLength + 16;
      let G = new Uint8Array(Z);
      let Y = new DataView(G.buffer, G.byteOffset, G.byteLength);
      let I = new JI6.Crc32();
      Y.setUint32(0, Z, false);
      Y.setUint32(4, Q.byteLength, false);
      Y.setUint32(8, I.update(G.subarray(0, 8)).digest(), false);
      G.set(Q, 12);
      G.set(B, Q.byteLength + 12);
      Y.setUint32(Z - 4, I.update(G.subarray(8, Z - 4)).digest(), false);
      return G;
    }
    decode(A) {
      let {
        headers: B,
        body: Q
      } = wu2(A);
      return {
        headers: this.headerMarshaller.parse(B),
        body: Q
      };
    }
    formatHeaders(A) {
      return this.headerMarshaller.format(A);
    }
  };
  var qI6 = class {
    constructor(A) {
      this.options = A;
    }
    static {
      EP(this, "MessageDecoderStream");
    }
    [Symbol.asyncIterator]() {
      return this.asyncIterator();
    }
    async *asyncIterator() {
      for await (let A of this.options.inputStream) {
        yield this.options.decoder.decode(A);
      }
    }
  };
  var NI6 = class {
    constructor(A) {
      this.options = A;
    }
    static {
      EP(this, "MessageEncoderStream");
    }
    [Symbol.asyncIterator]() {
      return this.asyncIterator();
    }
    async *asyncIterator() {
      for await (let A of this.options.messageStream) {
        yield this.options.encoder.encode(A);
      }
      if (this.options.includeEndFrame) {
        yield new Uint8Array(0);
      }
    }
  };
  var LI6 = class {
    constructor(A) {
      this.options = A;
    }
    static {
      EP(this, "SmithyMessageDecoderStream");
    }
    [Symbol.asyncIterator]() {
      return this.asyncIterator();
    }
    async *asyncIterator() {
      for await (let A of this.options.messageStream) {
        let B = await this.options.deserializer(A);
        if (B === undefined) {
          continue;
        }
        yield B;
      }
    }
  };
  var MI6 = class {
    constructor(A) {
      this.options = A;
    }
    static {
      EP(this, "SmithyMessageEncoderStream");
    }
    [Symbol.asyncIterator]() {
      return this.asyncIterator();
    }
    async *asyncIterator() {
      for await (let A of this.options.inputStream) {
        yield this.options.serializer(A);
      }
    }
  };
}