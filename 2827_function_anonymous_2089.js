(iL7, SSB) => {
  var RSB = _4();
  var TSB = OSB();
  var S0 = SSB.exports = RSB.util = RSB.util || {};
  (function () {
    if (typeof process !== "undefined" && process.nextTick) {
      S0.nextTick = process.nextTick;
      if (typeof setImmediate === "function") {
        S0.setImmediate = setImmediate;
      } else {
        S0.setImmediate = S0.nextTick;
      }
      return;
    }
    if (typeof setImmediate === "function") {
      S0.setImmediate = function () {
        return setImmediate.apply(undefined, arguments);
      };
      S0.nextTick = function (W) {
        return setImmediate(W);
      };
      return;
    }
    S0.setImmediate = function (W) {
      setTimeout(W, 0);
    };
    if (typeof window !== "undefined" && typeof window.postMessage === "function") {
      let W = function (J) {
        if (J.source === window && J.data === A) {
          J.stopPropagation();
          var X = B.slice();
          B.length = 0;
          X.forEach(function (F) {
            F();
          });
        }
      };
      var I = W;
      var A = "forge.setImmediate";
      var B = [];
      S0.setImmediate = function (J) {
        B.push(J);
        if (B.length === 1) {
          window.postMessage(A, "*");
        }
      };
      window.addEventListener("message", W, true);
    }
    if (typeof MutationObserver !== "undefined") {
      var Q = Date.now();
      var Z = true;
      var G = document.createElement("div");
      var B = [];
      new MutationObserver(function () {
        var J = B.slice();
        B.length = 0;
        J.forEach(function (X) {
          X();
        });
      }).observe(G, {
        attributes: true
      });
      var Y = S0.setImmediate;
      S0.setImmediate = function (J) {
        if (Date.now() - Q > 15) {
          Q = Date.now();
          Y(J);
        } else {
          B.push(J);
          if (B.length === 1) {
            G.setAttribute("a", Z = !Z);
          }
        }
      };
    }
    S0.nextTick = S0.setImmediate;
  })();
  S0.isNodejs = typeof process !== "undefined" && process.versions && process.versions.node;
  S0.globalScope = function () {
    if (S0.isNodejs) {
      return global;
    }
    if (typeof self === "undefined") {
      return window;
    } else {
      return self;
    }
  }();
  S0.isArray = Array.isArray || function (A) {
    return Object.prototype.toString.call(A) === "[object Array]";
  };
  S0.isArrayBuffer = function (A) {
    return typeof ArrayBuffer !== "undefined" && A instanceof ArrayBuffer;
  };
  S0.isArrayBufferView = function (A) {
    return A && S0.isArrayBuffer(A.buffer) && A.byteLength !== undefined;
  };
  function uY1(A) {
    if (A !== 8 && A !== 16 && A !== 24 && A !== 32) {
      throw new Error("Only 8, 16, 24, or 32 bits supported: " + A);
    }
  }
  S0.ByteBuffer = HL0;
  function HL0(A) {
    this.data = "";
    this.read = 0;
    if (typeof A === "string") {
      this.data = A;
    } else if (S0.isArrayBuffer(A) || S0.isArrayBufferView(A)) {
      if (typeof Buffer !== "undefined" && A instanceof Buffer) {
        this.data = A.toString("binary");
      } else {
        var B = new Uint8Array(A);
        try {
          this.data = String.fromCharCode.apply(null, B);
        } catch (Z) {
          for (var Q = 0; Q < B.length; ++Q) {
            this.putByte(B[Q]);
          }
        }
      }
    } else if (A instanceof HL0 || typeof A === "object" && typeof A.data === "string" && typeof A.read === "number") {
      this.data = A.data;
      this.read = A.read;
    }
    this._constructedStringLength = 0;
  }
  S0.ByteStringBuffer = HL0;
  var fV5 = 4096;
  S0.ByteStringBuffer.prototype._optimizeConstructedString = function (A) {
    this._constructedStringLength += A;
    if (this._constructedStringLength > fV5) {
      this.data.substr(0, 1);
      this._constructedStringLength = 0;
    }
  };
  S0.ByteStringBuffer.prototype.length = function () {
    return this.data.length - this.read;
  };
  S0.ByteStringBuffer.prototype.isEmpty = function () {
    return this.length() <= 0;
  };
  S0.ByteStringBuffer.prototype.putByte = function (A) {
    return this.putBytes(String.fromCharCode(A));
  };
  S0.ByteStringBuffer.prototype.fillWithByte = function (A, B) {
    A = String.fromCharCode(A);
    var Q = this.data;
    while (B > 0) {
      if (B & 1) {
        Q += A;
      }
      B >>>= 1;
      if (B > 0) {
        A += A;
      }
    }
    this.data = Q;
    this._optimizeConstructedString(B);
    return this;
  };
  S0.ByteStringBuffer.prototype.putBytes = function (A) {
    this.data += A;
    this._optimizeConstructedString(A.length);
    return this;
  };
  S0.ByteStringBuffer.prototype.putString = function (A) {
    return this.putBytes(S0.encodeUtf8(A));
  };
  S0.ByteStringBuffer.prototype.putInt16 = function (A) {
    return this.putBytes(String.fromCharCode(A >> 8 & 255) + String.fromCharCode(A & 255));
  };
  S0.ByteStringBuffer.prototype.putInt24 = function (A) {
    return this.putBytes(String.fromCharCode(A >> 16 & 255) + String.fromCharCode(A >> 8 & 255) + String.fromCharCode(A & 255));
  };
  S0.ByteStringBuffer.prototype.putInt32 = function (A) {
    return this.putBytes(String.fromCharCode(A >> 24 & 255) + String.fromCharCode(A >> 16 & 255) + String.fromCharCode(A >> 8 & 255) + String.fromCharCode(A & 255));
  };
  S0.ByteStringBuffer.prototype.putInt16Le = function (A) {
    return this.putBytes(String.fromCharCode(A & 255) + String.fromCharCode(A >> 8 & 255));
  };
  S0.ByteStringBuffer.prototype.putInt24Le = function (A) {
    return this.putBytes(String.fromCharCode(A & 255) + String.fromCharCode(A >> 8 & 255) + String.fromCharCode(A >> 16 & 255));
  };
  S0.ByteStringBuffer.prototype.putInt32Le = function (A) {
    return this.putBytes(String.fromCharCode(A & 255) + String.fromCharCode(A >> 8 & 255) + String.fromCharCode(A >> 16 & 255) + String.fromCharCode(A >> 24 & 255));
  };
  S0.ByteStringBuffer.prototype.putInt = function (A, B) {
    uY1(B);
    var Q = "";
    do {
      B -= 8;
      Q += String.fromCharCode(A >> B & 255);
    } while (B > 0);
    return this.putBytes(Q);
  };
  S0.ByteStringBuffer.prototype.putSignedInt = function (A, B) {
    if (A < 0) {
      A += 2 << B - 1;
    }
    return this.putInt(A, B);
  };
  S0.ByteStringBuffer.prototype.putBuffer = function (A) {
    return this.putBytes(A.getBytes());
  };
  S0.ByteStringBuffer.prototype.getByte = function () {
    return this.data.charCodeAt(this.read++);
  };
  S0.ByteStringBuffer.prototype.getInt16 = function () {
    var A = this.data.charCodeAt(this.read) << 8 ^ this.data.charCodeAt(this.read + 1);
    this.read += 2;
    return A;
  };
  S0.ByteStringBuffer.prototype.getInt24 = function () {
    var A = this.data.charCodeAt(this.read) << 16 ^ this.data.charCodeAt(this.read + 1) << 8 ^ this.data.charCodeAt(this.read + 2);
    this.read += 3;
    return A;
  };
  S0.ByteStringBuffer.prototype.getInt32 = function () {
    var A = this.data.charCodeAt(this.read) << 24 ^ this.data.charCodeAt(this.read + 1) << 16 ^ this.data.charCodeAt(this.read + 2) << 8 ^ this.data.charCodeAt(this.read + 3);
    this.read += 4;
    return A;
  };
  S0.ByteStringBuffer.prototype.getInt16Le = function () {
    var A = this.data.charCodeAt(this.read) ^ this.data.charCodeAt(this.read + 1) << 8;
    this.read += 2;
    return A;
  };
  S0.ByteStringBuffer.prototype.getInt24Le = function () {
    var A = this.data.charCodeAt(this.read) ^ this.data.charCodeAt(this.read + 1) << 8 ^ this.data.charCodeAt(this.read + 2) << 16;
    this.read += 3;
    return A;
  };
  S0.ByteStringBuffer.prototype.getInt32Le = function () {
    var A = this.data.charCodeAt(this.read) ^ this.data.charCodeAt(this.read + 1) << 8 ^ this.data.charCodeAt(this.read + 2) << 16 ^ this.data.charCodeAt(this.read + 3) << 24;
    this.read += 4;
    return A;
  };
  S0.ByteStringBuffer.prototype.getInt = function (A) {
    uY1(A);
    var B = 0;
    do {
      B = (B << 8) + this.data.charCodeAt(this.read++);
      A -= 8;
    } while (A > 0);
    return B;
  };
  S0.ByteStringBuffer.prototype.getSignedInt = function (A) {
    var B = this.getInt(A);
    var Q = 2 << A - 2;
    if (B >= Q) {
      B -= Q << 1;
    }
    return B;
  };
  S0.ByteStringBuffer.prototype.getBytes = function (A) {
    var B;
    if (A) {
      A = Math.min(this.length(), A);
      B = this.data.slice(this.read, this.read + A);
      this.read += A;
    } else if (A === 0) {
      B = "";
    } else {
      B = this.read === 0 ? this.data : this.data.slice(this.read);
      this.clear();
    }
    return B;
  };
  S0.ByteStringBuffer.prototype.bytes = function (A) {
    if (typeof A === "undefined") {
      return this.data.slice(this.read);
    } else {
      return this.data.slice(this.read, this.read + A);
    }
  };
  S0.ByteStringBuffer.prototype.at = function (A) {
    return this.data.charCodeAt(this.read + A);
  };
  S0.ByteStringBuffer.prototype.setAt = function (A, B) {
    this.data = this.data.substr(0, this.read + A) + String.fromCharCode(B) + this.data.substr(this.read + A + 1);
    return this;
  };
  S0.ByteStringBuffer.prototype.last = function () {
    return this.data.charCodeAt(this.data.length - 1);
  };
  S0.ByteStringBuffer.prototype.copy = function () {
    var A = S0.createBuffer(this.data);
    A.read = this.read;
    return A;
  };
  S0.ByteStringBuffer.prototype.compact = function () {
    if (this.read > 0) {
      this.data = this.data.slice(this.read);
      this.read = 0;
    }
    return this;
  };
  S0.ByteStringBuffer.prototype.clear = function () {
    this.data = "";
    this.read = 0;
    return this;
  };
  S0.ByteStringBuffer.prototype.truncate = function (A) {
    var B = Math.max(0, this.length() - A);
    this.data = this.data.substr(this.read, B);
    this.read = 0;
    return this;
  };
  S0.ByteStringBuffer.prototype.toHex = function () {
    var A = "";
    for (var B = this.read; B < this.data.length; ++B) {
      var Q = this.data.charCodeAt(B);
      if (Q < 16) {
        A += "0";
      }
      A += Q.toString(16);
    }
    return A;
  };
  S0.ByteStringBuffer.prototype.toString = function () {
    return S0.decodeUtf8(this.bytes());
  };
  function hV5(A, B) {
    B = B || {};
    this.read = B.readOffset || 0;
    this.growSize = B.growSize || 1024;
    var Q = S0.isArrayBuffer(A);
    var Z = S0.isArrayBufferView(A);
    if (Q || Z) {
      if (Q) {
        this.data = new DataView(A);
      } else {
        this.data = new DataView(A.buffer, A.byteOffset, A.byteLength);
      }
      this.write = "writeOffset" in B ? B.writeOffset : this.data.byteLength;
      return;
    }
    this.data = new DataView(new ArrayBuffer(0));
    this.write = 0;
    if (A !== null && A !== undefined) {
      this.putBytes(A);
    }
    if ("writeOffset" in B) {
      this.write = B.writeOffset;
    }
  }
  S0.DataBuffer = hV5;
  S0.DataBuffer.prototype.length = function () {
    return this.write - this.read;
  };
  S0.DataBuffer.prototype.isEmpty = function () {
    return this.length() <= 0;
  };
  S0.DataBuffer.prototype.accommodate = function (A, B) {
    if (this.length() >= A) {
      return this;
    }
    B = Math.max(B || this.growSize, A);
    var Q = new Uint8Array(this.data.buffer, this.data.byteOffset, this.data.byteLength);
    var Z = new Uint8Array(this.length() + B);
    Z.set(Q);
    this.data = new DataView(Z.buffer);
    return this;
  };
  S0.DataBuffer.prototype.putByte = function (A) {
    this.accommodate(1);
    this.data.setUint8(this.write++, A);
    return this;
  };
  S0.DataBuffer.prototype.fillWithByte = function (A, B) {
    this.accommodate(B);
    for (var Q = 0; Q < B; ++Q) {
      this.data.setUint8(A);
    }
    return this;
  };
  S0.DataBuffer.prototype.putBytes = function (A, B) {
    if (S0.isArrayBufferView(A)) {
      var Q = new Uint8Array(A.buffer, A.byteOffset, A.byteLength);
      var Z = Q.byteLength - Q.byteOffset;
      this.accommodate(Z);
      var G = new Uint8Array(this.data.buffer, this.write);
      G.set(Q);
      this.write += Z;
      return this;
    }
    if (S0.isArrayBuffer(A)) {
      var Q = new Uint8Array(A);
      this.accommodate(Q.byteLength);
      var G = new Uint8Array(this.data.buffer);
      G.set(Q, this.write);
      this.write += Q.byteLength;
      return this;
    }
    if (A instanceof S0.DataBuffer || typeof A === "object" && typeof A.read === "number" && typeof A.write === "number" && S0.isArrayBufferView(A.data)) {
      var Q = new Uint8Array(A.data.byteLength, A.read, A.length());
      this.accommodate(Q.byteLength);
      var G = new Uint8Array(A.data.byteLength, this.write);
      G.set(Q);
      this.write += Q.byteLength;
      return this;
    }
    if (A instanceof S0.ByteStringBuffer) {
      A = A.data;
      B = "binary";
    }
    B = B || "binary";
    if (typeof A === "string") {
      var Y;
      if (B === "hex") {
        this.accommodate(Math.ceil(A.length / 2));
        Y = new Uint8Array(this.data.buffer, this.write);
        this.write += S0.binary.hex.decode(A, Y, this.write);
        return this;
      }
      if (B === "base64") {
        this.accommodate(Math.ceil(A.length / 4) * 3);
        Y = new Uint8Array(this.data.buffer, this.write);
        this.write += S0.binary.base64.decode(A, Y, this.write);
        return this;
      }
      if (B === "utf8") {
        A = S0.encodeUtf8(A);
        B = "binary";
      }
      if (B === "binary" || B === "raw") {
        this.accommodate(A.length);
        Y = new Uint8Array(this.data.buffer, this.write);
        this.write += S0.binary.raw.decode(Y);
        return this;
      }
      if (B === "utf16") {
        this.accommodate(A.length * 2);
        Y = new Uint16Array(this.data.buffer, this.write);
        this.write += S0.text.utf16.encode(Y);
        return this;
      }
      throw new Error("Invalid encoding: " + B);
    }
    throw Error("Invalid parameter: " + A);
  };
  S0.DataBuffer.prototype.putBuffer = function (A) {
    this.putBytes(A);
    A.clear();
    return this;
  };
  S0.DataBuffer.prototype.putString = function (A) {
    return this.putBytes(A, "utf16");
  };
  S0.DataBuffer.prototype.putInt16 = function (A) {
    this.accommodate(2);
    this.data.setInt16(this.write, A);
    this.write += 2;
    return this;
  };
  S0.DataBuffer.prototype.putInt24 = function (A) {
    this.accommodate(3);
    this.data.setInt16(this.write, A >> 8 & 65535);
    this.data.setInt8(this.write, A >> 16 & 255);
    this.write += 3;
    return this;
  };
  S0.DataBuffer.prototype.putInt32 = function (A) {
    this.accommodate(4);
    this.data.setInt32(this.write, A);
    this.write += 4;
    return this;
  };
  S0.DataBuffer.prototype.putInt16Le = function (A) {
    this.accommodate(2);
    this.data.setInt16(this.write, A, true);
    this.write += 2;
    return this;
  };
  S0.DataBuffer.prototype.putInt24Le = function (A) {
    this.accommodate(3);
    this.data.setInt8(this.write, A >> 16 & 255);
    this.data.setInt16(this.write, A >> 8 & 65535, true);
    this.write += 3;
    return this;
  };
  S0.DataBuffer.prototype.putInt32Le = function (A) {
    this.accommodate(4);
    this.data.setInt32(this.write, A, true);
    this.write += 4;
    return this;
  };
  S0.DataBuffer.prototype.putInt = function (A, B) {
    uY1(B);
    this.accommodate(B / 8);
    do {
      B -= 8;
      this.data.setInt8(this.write++, A >> B & 255);
    } while (B > 0);
    return this;
  };
  S0.DataBuffer.prototype.putSignedInt = function (A, B) {
    uY1(B);
    this.accommodate(B / 8);
    if (A < 0) {
      A += 2 << B - 1;
    }
    return this.putInt(A, B);
  };
  S0.DataBuffer.prototype.getByte = function () {
    return this.data.getInt8(this.read++);
  };
  S0.DataBuffer.prototype.getInt16 = function () {
    var A = this.data.getInt16(this.read);
    this.read += 2;
    return A;
  };
  S0.DataBuffer.prototype.getInt24 = function () {
    var A = this.data.getInt16(this.read) << 8 ^ this.data.getInt8(this.read + 2);
    this.read += 3;
    return A;
  };
  S0.DataBuffer.prototype.getInt32 = function () {
    var A = this.data.getInt32(this.read);
    this.read += 4;
    return A;
  };
  S0.DataBuffer.prototype.getInt16Le = function () {
    var A = this.data.getInt16(this.read, true);
    this.read += 2;
    return A;
  };
  S0.DataBuffer.prototype.getInt24Le = function () {
    var A = this.data.getInt8(this.read) ^ this.data.getInt16(this.read + 1, true) << 8;
    this.read += 3;
    return A;
  };
  S0.DataBuffer.prototype.getInt32Le = function () {
    var A = this.data.getInt32(this.read, true);
    this.read += 4;
    return A;
  };
  S0.DataBuffer.prototype.getInt = function (A) {
    uY1(A);
    var B = 0;
    do {
      B = (B << 8) + this.data.getInt8(this.read++);
      A -= 8;
    } while (A > 0);
    return B;
  };
  S0.DataBuffer.prototype.getSignedInt = function (A) {
    var B = this.getInt(A);
    var Q = 2 << A - 2;
    if (B >= Q) {
      B -= Q << 1;
    }
    return B;
  };
  S0.DataBuffer.prototype.getBytes = function (A) {
    var B;
    if (A) {
      A = Math.min(this.length(), A);
      B = this.data.slice(this.read, this.read + A);
      this.read += A;
    } else if (A === 0) {
      B = "";
    } else {
      B = this.read === 0 ? this.data : this.data.slice(this.read);
      this.clear();
    }
    return B;
  };
  S0.DataBuffer.prototype.bytes = function (A) {
    if (typeof A === "undefined") {
      return this.data.slice(this.read);
    } else {
      return this.data.slice(this.read, this.read + A);
    }
  };
  S0.DataBuffer.prototype.at = function (A) {
    return this.data.getUint8(this.read + A);
  };
  S0.DataBuffer.prototype.setAt = function (A, B) {
    this.data.setUint8(A, B);
    return this;
  };
  S0.DataBuffer.prototype.last = function () {
    return this.data.getUint8(this.write - 1);
  };
  S0.DataBuffer.prototype.copy = function () {
    return new S0.DataBuffer(this);
  };
  S0.DataBuffer.prototype.compact = function () {
    if (this.read > 0) {
      var A = new Uint8Array(this.data.buffer, this.read);
      var B = new Uint8Array(A.byteLength);
      B.set(A);
      this.data = new DataView(B);
      this.write -= this.read;
      this.read = 0;
    }
    return this;
  };
  S0.DataBuffer.prototype.clear = function () {
    this.data = new DataView(new ArrayBuffer(0));
    this.read = this.write = 0;
    return this;
  };
  S0.DataBuffer.prototype.truncate = function (A) {
    this.write = Math.max(0, this.length() - A);
    this.read = Math.min(this.read, this.write);
    return this;
  };
  S0.DataBuffer.prototype.toHex = function () {
    var A = "";
    for (var B = this.read; B < this.data.byteLength; ++B) {
      var Q = this.data.getUint8(B);
      if (Q < 16) {
        A += "0";
      }
      A += Q.toString(16);
    }
    return A;
  };
  S0.DataBuffer.prototype.toString = function (A) {
    var B = new Uint8Array(this.data, this.read, this.length());
    A = A || "utf8";
    if (A === "binary" || A === "raw") {
      return S0.binary.raw.encode(B);
    }
    if (A === "hex") {
      return S0.binary.hex.encode(B);
    }
    if (A === "base64") {
      return S0.binary.base64.encode(B);
    }
    if (A === "utf8") {
      return S0.text.utf8.decode(B);
    }
    if (A === "utf16") {
      return S0.text.utf16.decode(B);
    }
    throw new Error("Invalid encoding: " + A);
  };
  S0.createBuffer = function (A, B) {
    B = B || "raw";
    if (A !== undefined && B === "utf8") {
      A = S0.encodeUtf8(A);
    }
    return new S0.ByteBuffer(A);
  };
  S0.fillString = function (A, B) {
    var Q = "";
    while (B > 0) {
      if (B & 1) {
        Q += A;
      }
      B >>>= 1;
      if (B > 0) {
        A += A;
      }
    }
    return Q;
  };
  S0.xorBytes = function (A, B, Q) {
    var Z = "";
    var G = "";
    var Y = "";
    var I = 0;
    var W = 0;
    for (; Q > 0; --Q, ++I) {
      G = A.charCodeAt(I) ^ B.charCodeAt(I);
      if (W >= 10) {
        Z += Y;
        Y = "";
        W = 0;
      }
      Y += String.fromCharCode(G);
      ++W;
    }
    Z += Y;
    return Z;
  };
  S0.hexToBytes = function (A) {
    var B = "";
    var Q = 0;
    if (A.length & true) {
      Q = 1;
      B += String.fromCharCode(parseInt(A[0], 16));
    }
    for (; Q < A.length; Q += 2) {
      B += String.fromCharCode(parseInt(A.substr(Q, 2), 16));
    }
    return B;
  };
  S0.bytesToHex = function (A) {
    return S0.createBuffer(A).toHex();
  };
  S0.int32ToBytes = function (A) {
    return String.fromCharCode(A >> 24 & 255) + String.fromCharCode(A >> 16 & 255) + String.fromCharCode(A >> 8 & 255) + String.fromCharCode(A & 255);
  };
  var Lv = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  var Mv = [62, -1, -1, -1, 63, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, -1, -1, -1, 64, -1, -1, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, -1, -1, -1, -1, -1, -1, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51];
  var PSB = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  S0.encode64 = function (A, B) {
    var Q = "";
    var Z = "";
    var G;
    var Y;
    var I;
    var W = 0;
    while (W < A.length) {
      G = A.charCodeAt(W++);
      Y = A.charCodeAt(W++);
      I = A.charCodeAt(W++);
      Q += Lv.charAt(G >> 2);
      Q += Lv.charAt((G & 3) << 4 | Y >> 4);
      if (isNaN(Y)) {
        Q += "==";
      } else {
        Q += Lv.charAt((Y & 15) << 2 | I >> 6);
        Q += isNaN(I) ? "=" : Lv.charAt(I & 63);
      }
      if (B && Q.length > B) {
        Z += `${Q.substr(0, B)}\r
`;
        Q = Q.substr(B);
      }
    }
    Z += Q;
    return Z;
  };
  S0.decode64 = function (A) {
    A = A.replace(/[^A-Za-z0-9\+\/\=]/g, "");
    var B = "";
    var Q;
    var Z;
    var G;
    var Y;
    var I = 0;
    while (I < A.length) {
      Q = Mv[A.charCodeAt(I++) - 43];
      Z = Mv[A.charCodeAt(I++) - 43];
      G = Mv[A.charCodeAt(I++) - 43];
      Y = Mv[A.charCodeAt(I++) - 43];
      B += String.fromCharCode(Q << 2 | Z >> 4);
      if (G !== 64) {
        B += String.fromCharCode((Z & 15) << 4 | G >> 2);
        if (Y !== 64) {
          B += String.fromCharCode((G & 3) << 6 | Y);
        }
      }
    }
    return B;
  };
  S0.encodeUtf8 = function (A) {
    return unescape(encodeURIComponent(A));
  };
  S0.decodeUtf8 = function (A) {
    return decodeURIComponent(escape(A));
  };
  S0.binary = {
    raw: {},
    hex: {},
    base64: {},
    base58: {},
    baseN: {
      encode: TSB.encode,
      decode: TSB.decode
    }
  };
  S0.binary.raw.encode = function (A) {
    return String.fromCharCode.apply(null, A);
  };
  S0.binary.raw.decode = function (A, B, Q) {
    var Z = B;
    if (!Z) {
      Z = new Uint8Array(A.length);
    }
    Q = Q || 0;
    var G = Q;
    for (var Y = 0; Y < A.length; ++Y) {
      Z[G++] = A.charCodeAt(Y);
    }
    if (B) {
      return G - Q;
    } else {
      return Z;
    }
  };
  S0.binary.hex.encode = S0.bytesToHex;
  S0.binary.hex.decode = function (A, B, Q) {
    var Z = B;
    if (!Z) {
      Z = new Uint8Array(Math.ceil(A.length / 2));
    }
    Q = Q || 0;
    var G = 0;
    var Y = Q;
    if (A.length & 1) {
      G = 1;
      Z[Y++] = parseInt(A[0], 16);
    }
    for (; G < A.length; G += 2) {
      Z[Y++] = parseInt(A.substr(G, 2), 16);
    }
    if (B) {
      return Y - Q;
    } else {
      return Z;
    }
  };
  S0.binary.base64.encode = function (A, B) {
    var Q = "";
    var Z = "";
    var G;
    var Y;
    var I;
    var W = 0;
    while (W < A.byteLength) {
      G = A[W++];
      Y = A[W++];
      I = A[W++];
      Q += Lv.charAt(G >> 2);
      Q += Lv.charAt((G & 3) << 4 | Y >> 4);
      if (isNaN(Y)) {
        Q += "==";
      } else {
        Q += Lv.charAt((Y & 15) << 2 | I >> 6);
        Q += isNaN(I) ? "=" : Lv.charAt(I & 63);
      }
      if (B && Q.length > B) {
        Z += `${Q.substr(0, B)}\r
`;
        Q = Q.substr(B);
      }
    }
    Z += Q;
    return Z;
  };
  S0.binary.base64.decode = function (A, B, Q) {
    var Z = B;
    if (!Z) {
      Z = new Uint8Array(Math.ceil(A.length / 4) * 3);
    }
    A = A.replace(/[^A-Za-z0-9\+\/\=]/g, "");
    Q = Q || 0;
    var G;
    var Y;
    var I;
    var W;
    var J = 0;
    var X = Q;
    while (J < A.length) {
      G = Mv[A.charCodeAt(J++) - 43];
      Y = Mv[A.charCodeAt(J++) - 43];
      I = Mv[A.charCodeAt(J++) - 43];
      W = Mv[A.charCodeAt(J++) - 43];
      Z[X++] = G << 2 | Y >> 4;
      if (I !== 64) {
        Z[X++] = (Y & 15) << 4 | I >> 2;
        if (W !== 64) {
          Z[X++] = (I & 3) << 6 | W;
        }
      }
    }
    if (B) {
      return X - Q;
    } else {
      return Z.subarray(0, X);
    }
  };
  S0.binary.base58.encode = function (A, B) {
    return S0.binary.baseN.encode(A, PSB, B);
  };
  S0.binary.base58.decode = function (A, B) {
    return S0.binary.baseN.decode(A, PSB, B);
  };
  S0.text = {
    utf8: {},
    utf16: {}
  };
  S0.text.utf8.encode = function (A, B, Q) {
    A = S0.encodeUtf8(A);
    var Z = B;
    if (!Z) {
      Z = new Uint8Array(A.length);
    }
    Q = Q || 0;
    var G = Q;
    for (var Y = 0; Y < A.length; ++Y) {
      Z[G++] = A.charCodeAt(Y);
    }
    if (B) {
      return G - Q;
    } else {
      return Z;
    }
  };
  S0.text.utf8.decode = function (A) {
    return S0.decodeUtf8(String.fromCharCode.apply(null, A));
  };
  S0.text.utf16.encode = function (A, B, Q) {
    var Z = B;
    if (!Z) {
      Z = new Uint8Array(A.length * 2);
    }
    var G = new Uint16Array(Z.buffer);
    Q = Q || 0;
    var Y = Q;
    var I = Q;
    for (var W = 0; W < A.length; ++W) {
      G[I++] = A.charCodeAt(W);
      Y += 2;
    }
    if (B) {
      return Y - Q;
    } else {
      return Z;
    }
  };
  S0.text.utf16.decode = function (A) {
    return String.fromCharCode.apply(null, new Uint16Array(A.buffer));
  };
  S0.deflate = function (A, B, Q) {
    B = S0.decode64(A.deflate(S0.encode64(B)).rval);
    if (Q) {
      var Z = 2;
      var G = B.charCodeAt(1);
      if (G & 32) {
        Z = 6;
      }
      B = B.substring(Z, B.length - 4);
    }
    return B;
  };
  S0.inflate = function (A, B, Q) {
    var Z = A.inflate(S0.encode64(B)).rval;
    if (Z === null) {
      return null;
    } else {
      return S0.decode64(Z);
    }
  };
  function zL0(A, B, Q) {
    if (!A) {
      throw new Error("WebStorage not available.");
    }
    var Z;
    if (Q === null) {
      Z = A.removeItem(B);
    } else {
      Q = S0.encode64(JSON.stringify(Q));
      Z = A.setItem(B, Q);
    }
    if (typeof Z !== "undefined" && Z.rval !== true) {
      var G = new Error(Z.error.message);
      G.id = Z.error.id;
      G.name = Z.error.name;
      throw G;
    }
  }
  function DL0(A, B) {
    if (!A) {
      throw new Error("WebStorage not available.");
    }
    var Q = A.getItem(B);
    if (A.init) {
      if (Q.rval === null) {
        if (Q.error) {
          var Z = new Error(Q.error.message);
          Z.id = Q.error.id;
          Z.name = Q.error.name;
          throw Z;
        }
        Q = null;
      } else {
        Q = Q.rval;
      }
    }
    if (Q !== null) {
      Q = JSON.parse(S0.decode64(Q));
    }
    return Q;
  }
  function gV5(A, B, Q, Z) {
    var G = DL0(A, B);
    if (G === null) {
      G = {};
    }
    G[Q] = Z;
    zL0(A, B, G);
  }
  function uV5(A, B, Q) {
    var Z = DL0(A, B);
    if (Z !== null) {
      Z = Q in Z ? Z[Q] : null;
    }
    return Z;
  }
  function mV5(A, B, Q) {
    var Z = DL0(A, B);
    if (Z !== null && Q in Z) {
      delete Z[Q];
      var G = true;
      for (var Y in Z) {
        G = false;
        break;
      }
      if (G) {
        Z = null;
      }
      zL0(A, B, Z);
    }
  }
  function dV5(A, B) {
    zL0(A, B, null);
  }
  function Sb1(A, B, Q) {
    var Z = null;
    if (typeof Q === "undefined") {
      Q = ["web", "flash"];
    }
    var G;
    var Y = false;
    var I = null;
    for (var W in Q) {
      G = Q[W];
      try {
        if (G === "flash" || G === "both") {
          if (B[0] === null) {
            throw new Error("Flash local storage not available.");
          }
          Z = A.apply(this, B);
          Y = G === "flash";
        }
        if (G === "web" || G === "both") {
          B[0] = localStorage;
          Z = A.apply(this, B);
          Y = true;
        }
      } catch (J) {
        I = J;
      }
      if (Y) {
        break;
      }
    }
    if (!Y) {
      throw I;
    }
    return Z;
  }
  S0.setItem = function (A, B, Q, Z, G) {
    Sb1(gV5, arguments, G);
  };
  S0.getItem = function (A, B, Q, Z) {
    return Sb1(uV5, arguments, Z);
  };
  S0.removeItem = function (A, B, Q, Z) {
    Sb1(mV5, arguments, Z);
  };
  S0.clearItems = function (A, B, Q) {
    Sb1(dV5, arguments, Q);
  };
  S0.isEmpty = function (A) {
    for (var B in A) {
      if (A.hasOwnProperty(B)) {
        return false;
      }
    }
    return true;
  };
  S0.format = function (A) {
    var B = /%./g;
    var Q;
    var Z;
    var G = 0;
    var Y = [];
    var I = 0;
    while (Q = B.exec(A)) {
      Z = A.substring(I, B.lastIndex - 2);
      if (Z.length > 0) {
        Y.push(Z);
      }
      I = B.lastIndex;
      var W = Q[0][1];
      switch (W) {
        case "s":
        case "o":
          if (G < arguments.length) {
            Y.push(arguments[G++ + 1]);
          } else {
            Y.push("<?>");
          }
          break;
        case "%":
          Y.push("%");
          break;
        default:
          Y.push("<%" + W + "?>");
      }
    }
    Y.push(A.substring(I));
    return Y.join("");
  };
  S0.formatNumber = function (A, B, Q, Z) {
    var G = A;
    var Y = isNaN(B = Math.abs(B)) ? 2 : B;
    var I = Q === undefined ? "," : Q;
    var W = Z === undefined ? "." : Z;
    var J = G < 0 ? "-" : "";
    var X = parseInt(G = Math.abs(+G || 0).toFixed(Y), 10) + "";
    var F = X.length > 3 ? X.length % 3 : 0;
    return J + (F ? X.substr(0, F) + W : "") + X.substr(F).replace(/(\d{3})(?=\d)/g, "$1" + W) + (Y ? I + Math.abs(G - X).toFixed(Y).slice(2) : "");
  };
  S0.formatSize = function (A) {
    if (A >= 1073741824) {
      A = S0.formatNumber(A / 1073741824, 2, ".", "") + " GiB";
    } else if (A >= 1048576) {
      A = S0.formatNumber(A / 1048576, 2, ".", "") + " MiB";
    } else if (A >= 1024) {
      A = S0.formatNumber(A / 1024, 0) + " KiB";
    } else {
      A = S0.formatNumber(A, 0) + " bytes";
    }
    return A;
  };
  S0.bytesFromIP = function (A) {
    if (A.indexOf(".") !== -1) {
      return S0.bytesFromIPv4(A);
    }
    if (A.indexOf(":") !== -1) {
      return S0.bytesFromIPv6(A);
    }
    return null;
  };
  S0.bytesFromIPv4 = function (A) {
    A = A.split(".");
    if (A.length !== 4) {
      return null;
    }
    var B = S0.createBuffer();
    for (var Q = 0; Q < A.length; ++Q) {
      var Z = parseInt(A[Q], 10);
      if (isNaN(Z)) {
        return null;
      }
      B.putByte(Z);
    }
    return B.getBytes();
  };
  S0.bytesFromIPv6 = function (A) {
    var B = 0;
    A = A.split(":").filter(function (I) {
      if (I.length === 0) {
        ++B;
      }
      return true;
    });
    var Q = (8 - A.length + B) * 2;
    var Z = S0.createBuffer();
    for (var G = 0; G < 8; ++G) {
      if (!A[G] || A[G].length === 0) {
        Z.fillWithByte(0, Q);
        Q = 0;
        continue;
      }
      var Y = S0.hexToBytes(A[G]);
      if (Y.length < 2) {
        Z.putByte(0);
      }
      Z.putBytes(Y);
    }
    return Z.getBytes();
  };
  S0.bytesToIP = function (A) {
    if (A.length === 4) {
      return S0.bytesToIPv4(A);
    }
    if (A.length === 16) {
      return S0.bytesToIPv6(A);
    }
    return null;
  };
  S0.bytesToIPv4 = function (A) {
    if (A.length !== 4) {
      return null;
    }
    var B = [];
    for (var Q = 0; Q < A.length; ++Q) {
      B.push(A.charCodeAt(Q));
    }
    return B.join(".");
  };
  S0.bytesToIPv6 = function (A) {
    if (A.length !== 16) {
      return null;
    }
    var B = [];
    var Q = [];
    var Z = 0;
    for (var G = 0; G < A.length; G += 2) {
      var Y = S0.bytesToHex(A[G] + A[G + 1]);
      while (Y[0] === "0" && Y !== "0") {
        Y = Y.substr(1);
      }
      if (Y === "0") {
        var I = Q[Q.length - 1];
        var W = B.length;
        if (!I || W !== I.end + 1) {
          Q.push({
            start: W,
            end: W
          });
        } else {
          I.end = W;
          if (I.end - I.start > Q[Z].end - Q[Z].start) {
            Z = Q.length - 1;
          }
        }
      }
      B.push(Y);
    }
    if (Q.length > 0) {
      var J = Q[Z];
      if (J.end - J.start > 0) {
        B.splice(J.start, J.end - J.start + 1, "");
        if (J.start === 0) {
          B.unshift("");
        }
        if (J.end === 7) {
          B.push("");
        }
      }
    }
    return B.join(":");
  };
  S0.estimateCores = function (A, B) {
    if (typeof A === "function") {
      B = A;
      A = {};
    }
    A = A || {};
    if ("cores" in S0 && !A.update) {
      return B(null, S0.cores);
    }
    if (typeof navigator !== "undefined" && "hardwareConcurrency" in navigator && navigator.hardwareConcurrency > 0) {
      S0.cores = navigator.hardwareConcurrency;
      return B(null, S0.cores);
    }
    if (typeof Worker === "undefined") {
      S0.cores = 1;
      return B(null, S0.cores);
    }
    if (typeof Blob === "undefined") {
      S0.cores = 2;
      return B(null, S0.cores);
    }
    var Q = URL.createObjectURL(new Blob(["(", function () {
      self.addEventListener("message", function (I) {
        var W = Date.now();
        var J = W + 4;
        while (Date.now() < J);
        self.postMessage({
          st: W,
          et: J
        });
      });
    }.toString(), ")()"], {
      type: "application/javascript"
    }));
    Z([], 5, 16);
    function Z(I, W, J) {
      if (W === 0) {
        var X = Math.floor(I.reduce(function (F, V) {
          return F + V;
        }, 0) / I.length);
        S0.cores = Math.max(1, X);
        URL.revokeObjectURL(Q);
        return B(null, S0.cores);
      }
      G(J, function (F, V) {
        I.push(Y(J, V));
        Z(I, W - 1, J);
      });
    }
    function G(I, W) {
      var J = [];
      var X = [];
      for (var F = 0; F < I; ++F) {
        var V = new Worker(Q);
        V.addEventListener("message", function (K) {
          X.push(K.data);
          if (X.length === I) {
            for (var H = 0; H < I; ++H) {
              J[H].terminate();
            }
            W(null, X);
          }
        });
        J.push(V);
      }
      for (var F = 0; F < I; ++F) {
        J[F].postMessage(F);
      }
    }
    function Y(I, W) {
      var J = [];
      for (var X = 0; X < I; ++X) {
        var F = W[X];
        var V = J[X] = [];
        for (var K = 0; K < I; ++K) {
          if (X === K) {
            continue;
          }
          var H = W[K];
          if (F.st > H.st && F.st < H.et || H.st > F.st && H.st < F.et) {
            V.push(K);
          }
        }
      }
      return J.reduce(function (z, D) {
        return Math.max(z, D.length);
      }, 0);
    }
  };
}