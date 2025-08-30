(Rl8, Qb2) => {
  var {
    defineProperty: DP1,
    getOwnPropertyDescriptor: E86,
    getOwnPropertyNames: $86
  } = Object;
  var w86 = Object.prototype.hasOwnProperty;
  var UP = (A, B) => DP1(A, "name", {
    value: B,
    configurable: true
  });
  var q86 = (A, B) => {
    for (var Q in B) {
      DP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var N86 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of $86(B)) {
        if (!w86.call(A, G) && G !== Q) {
          DP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = E86(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var L86 = A => N86(DP1({}, "__esModule", {
    value: true
  }), A);
  var pv2 = {};
  q86(pv2, {
    EventStreamCodec: () => b86,
    HeaderMarshaller: () => av2,
    Int64: () => zP1,
    MessageDecoderStream: () => f86,
    MessageEncoderStream: () => h86,
    SmithyMessageDecoderStream: () => g86,
    SmithyMessageEncoderStream: () => u86
  });
  Qb2.exports = L86(pv2);
  var M86 = KP1();
  var Su = cv2();
  var iv2 = class A {
    constructor(B) {
      this.bytes = B;
      if (B.byteLength !== 8) {
        throw new Error("Int64 buffers must be exactly 8 bytes");
      }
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
        nJ0(Q);
      }
      return new A(Q);
    }
    valueOf() {
      let B = this.bytes.slice(0);
      let Q = B[0] & 128;
      if (Q) {
        nJ0(B);
      }
      return parseInt(Su.toHex(B), 16) * (Q ? -1 : 1);
    }
    toString() {
      return String(this.valueOf());
    }
  };
  UP(iv2, "Int64");
  var zP1 = iv2;
  function nJ0(A) {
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
  UP(nJ0, "negate");
  var nv2 = class A {
    constructor(B, Q) {
      this.toUtf8 = B;
      this.fromUtf8 = Q;
    }
    format(B) {
      let Q = [];
      for (let Y of Object.keys(B)) {
        let I = this.fromUtf8(Y);
        Q.push(Uint8Array.from([I.byteLength]), I, this.formatHeaderValue(B[Y]));
      }
      let Z = new Uint8Array(Q.reduce((Y, I) => Y + I.byteLength, 0));
      let G = 0;
      for (let Y of Q) {
        Z.set(Y, G);
        G += Y.byteLength;
      }
      return Z;
    }
    formatHeaderValue(B) {
      switch (B.type) {
        case "boolean":
          return Uint8Array.from([B.value ? 0 : 1]);
        case "byte":
          return Uint8Array.from([2, B.value]);
        case "short":
          let Q = new DataView(new ArrayBuffer(3));
          Q.setUint8(0, 3);
          Q.setInt16(1, B.value, false);
          return new Uint8Array(Q.buffer);
        case "integer":
          let Z = new DataView(new ArrayBuffer(5));
          Z.setUint8(0, 4);
          Z.setInt32(1, B.value, false);
          return new Uint8Array(Z.buffer);
        case "long":
          let G = new Uint8Array(9);
          G[0] = 5;
          G.set(B.value.bytes, 1);
          return G;
        case "binary":
          let Y = new DataView(new ArrayBuffer(3 + B.value.byteLength));
          Y.setUint8(0, 6);
          Y.setUint16(1, B.value.byteLength, false);
          let I = new Uint8Array(Y.buffer);
          I.set(B.value, 3);
          return I;
        case "string":
          let W = this.fromUtf8(B.value);
          let J = new DataView(new ArrayBuffer(3 + W.byteLength));
          J.setUint8(0, 7);
          J.setUint16(1, W.byteLength, false);
          let X = new Uint8Array(J.buffer);
          X.set(W, 3);
          return X;
        case "timestamp":
          let F = new Uint8Array(9);
          F[0] = 8;
          F.set(zP1.fromNumber(B.value.valueOf()).bytes, 1);
          return F;
        case "uuid":
          if (!_86.test(B.value)) {
            throw new Error(`Invalid UUID received: ${B.value}`);
          }
          let V = new Uint8Array(17);
          V[0] = 9;
          V.set(Su.fromHex(B.value.replace(/\-/g, "")), 1);
          return V;
      }
    }
    parse(B) {
      let Q = {};
      let Z = 0;
      while (Z < B.byteLength) {
        let G = B.getUint8(Z++);
        let Y = this.toUtf8(new Uint8Array(B.buffer, B.byteOffset + Z, G));
        Z += G;
        switch (B.getUint8(Z++)) {
          case 0:
            Q[Y] = {
              type: lv2,
              value: true
            };
            break;
          case 1:
            Q[Y] = {
              type: lv2,
              value: false
            };
            break;
          case 2:
            Q[Y] = {
              type: O86,
              value: B.getInt8(Z++)
            };
            break;
          case 3:
            Q[Y] = {
              type: R86,
              value: B.getInt16(Z, false)
            };
            Z += 2;
            break;
          case 4:
            Q[Y] = {
              type: T86,
              value: B.getInt32(Z, false)
            };
            Z += 4;
            break;
          case 5:
            Q[Y] = {
              type: P86,
              value: new zP1(new Uint8Array(B.buffer, B.byteOffset + Z, 8))
            };
            Z += 8;
            break;
          case 6:
            let I = B.getUint16(Z, false);
            Z += 2;
            Q[Y] = {
              type: S86,
              value: new Uint8Array(B.buffer, B.byteOffset + Z, I)
            };
            Z += I;
            break;
          case 7:
            let W = B.getUint16(Z, false);
            Z += 2;
            Q[Y] = {
              type: j86,
              value: this.toUtf8(new Uint8Array(B.buffer, B.byteOffset + Z, W))
            };
            Z += W;
            break;
          case 8:
            Q[Y] = {
              type: y86,
              value: new Date(new zP1(new Uint8Array(B.buffer, B.byteOffset + Z, 8)).valueOf())
            };
            Z += 8;
            break;
          case 9:
            let J = new Uint8Array(B.buffer, B.byteOffset + Z, 16);
            Z += 16;
            Q[Y] = {
              type: k86,
              value: `${Su.toHex(J.subarray(0, 4))}-${Su.toHex(J.subarray(4, 6))}-${Su.toHex(J.subarray(6, 8))}-${Su.toHex(J.subarray(8, 10))}-${Su.toHex(J.subarray(10))}`
            };
            break;
          default:
            throw new Error("Unrecognized header type tag");
        }
      }
      return Q;
    }
  };
  UP(nv2, "HeaderMarshaller");
  var av2 = nv2;
  var lv2 = "boolean";
  var O86 = "byte";
  var R86 = "short";
  var T86 = "integer";
  var P86 = "long";
  var S86 = "binary";
  var j86 = "string";
  var y86 = "timestamp";
  var k86 = "uuid";
  var _86 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
  var x86 = KP1();
  var sv2 = 4;
  var t_ = sv2 * 2;
  var ju = 4;
  var v86 = t_ + ju * 2;
  function rv2({
    byteLength: A,
    byteOffset: B,
    buffer: Q
  }) {
    if (A < v86) {
      throw new Error("Provided message too short to accommodate event stream message overhead");
    }
    let Z = new DataView(Q, B, A);
    let G = Z.getUint32(0, false);
    if (A !== G) {
      throw new Error("Reported message length does not match received message length");
    }
    let Y = Z.getUint32(sv2, false);
    let I = Z.getUint32(t_, false);
    let W = Z.getUint32(A - ju, false);
    let J = new x86.Crc32().update(new Uint8Array(Q, B, t_));
    if (I !== J.digest()) {
      throw new Error(`The prelude checksum specified in the message (${I}) does not match the calculated CRC32 checksum (${J.digest()})`);
    }
    J.update(new Uint8Array(Q, B + t_, A - (t_ + ju)));
    if (W !== J.digest()) {
      throw new Error(`The message checksum (${J.digest()}) did not match the expected value of ${W}`);
    }
    return {
      headers: new DataView(Q, B + t_ + ju, Y),
      body: new Uint8Array(Q, B + t_ + ju + Y, G - Y - (t_ + ju + ju))
    };
  }
  UP(rv2, "splitMessage");
  var ov2 = class A {
    constructor(B, Q) {
      this.headerMarshaller = new av2(B, Q);
      this.messageBuffer = [];
      this.isEndOfStream = false;
    }
    feed(B) {
      this.messageBuffer.push(this.decode(B));
    }
    endOfStream() {
      this.isEndOfStream = true;
    }
    getMessage() {
      let B = this.messageBuffer.pop();
      let Q = this.isEndOfStream;
      return {
        getMessage() {
          return B;
        },
        isEndOfStream() {
          return Q;
        }
      };
    }
    getAvailableMessages() {
      let B = this.messageBuffer;
      this.messageBuffer = [];
      let Q = this.isEndOfStream;
      return {
        getMessages() {
          return B;
        },
        isEndOfStream() {
          return Q;
        }
      };
    }
    encode({
      headers: B,
      body: Q
    }) {
      let Z = this.headerMarshaller.format(B);
      let G = Z.byteLength + Q.byteLength + 16;
      let Y = new Uint8Array(G);
      let I = new DataView(Y.buffer, Y.byteOffset, Y.byteLength);
      let W = new M86.Crc32();
      I.setUint32(0, G, false);
      I.setUint32(4, Z.byteLength, false);
      I.setUint32(8, W.update(Y.subarray(0, 8)).digest(), false);
      Y.set(Z, 12);
      Y.set(Q, Z.byteLength + 12);
      I.setUint32(G - 4, W.update(Y.subarray(8, G - 4)).digest(), false);
      return Y;
    }
    decode(B) {
      let {
        headers: Q,
        body: Z
      } = rv2(B);
      return {
        headers: this.headerMarshaller.parse(Q),
        body: Z
      };
    }
    formatHeaders(B) {
      return this.headerMarshaller.format(B);
    }
  };
  UP(ov2, "EventStreamCodec");
  var b86 = ov2;
  var tv2 = class A {
    constructor(B) {
      this.options = B;
    }
    [Symbol.asyncIterator]() {
      return this.asyncIterator();
    }
    async *asyncIterator() {
      for await (let B of this.options.inputStream) {
        yield this.options.decoder.decode(B);
      }
    }
  };
  UP(tv2, "MessageDecoderStream");
  var f86 = tv2;
  var ev2 = class A {
    constructor(B) {
      this.options = B;
    }
    [Symbol.asyncIterator]() {
      return this.asyncIterator();
    }
    async *asyncIterator() {
      for await (let B of this.options.messageStream) {
        yield this.options.encoder.encode(B);
      }
      if (this.options.includeEndFrame) {
        yield new Uint8Array(0);
      }
    }
  };
  UP(ev2, "MessageEncoderStream");
  var h86 = ev2;
  var Ab2 = class A {
    constructor(B) {
      this.options = B;
    }
    [Symbol.asyncIterator]() {
      return this.asyncIterator();
    }
    async *asyncIterator() {
      for await (let B of this.options.messageStream) {
        let Q = await this.options.deserializer(B);
        if (Q === undefined) {
          continue;
        }
        yield Q;
      }
    }
  };
  UP(Ab2, "SmithyMessageDecoderStream");
  var g86 = Ab2;
  var Bb2 = class A {
    constructor(B) {
      this.options = B;
    }
    [Symbol.asyncIterator]() {
      return this.asyncIterator();
    }
    async *asyncIterator() {
      for await (let B of this.options.inputStream) {
        yield this.options.serializer(B);
      }
    }
  };
  UP(Bb2, "SmithyMessageEncoderStream");
  var u86 = Bb2;
}