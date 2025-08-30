(vX7, WCB) => {
  WCB.exports = DY;
  var fw = SM();
  var H$0;
  var YCB = fw.LongBits;
  var a25 = fw.utf8;
  function hw(A, B) {
    return RangeError("index out of range: " + A.pos + " + " + (B || 1) + " > " + A.len);
  }
  function DY(A) {
    this.buf = A;
    this.pos = 0;
    this.len = A.length;
  }
  var ZCB = typeof Uint8Array !== "undefined" ? function A(B) {
    if (B instanceof Uint8Array || Array.isArray(B)) {
      return new DY(B);
    }
    throw Error("illegal buffer");
  } : function A(B) {
    if (Array.isArray(B)) {
      return new DY(B);
    }
    throw Error("illegal buffer");
  };
  var ICB = function A() {
    if (fw.Buffer) {
      return function B(Q) {
        return (DY.create = function Z(G) {
          if (fw.Buffer.isBuffer(G)) {
            return new H$0(G);
          } else {
            return ZCB(G);
          }
        })(Q);
      };
    } else {
      return ZCB;
    }
  };
  DY.create = ICB();
  DY.prototype._slice = fw.Array.prototype.subarray || fw.Array.prototype.slice;
  DY.prototype.uint32 = function A() {
    var B = 4294967295;
    return function Q() {
      B = (this.buf[this.pos] & 127) >>> 0;
      if (this.buf[this.pos++] < 128) {
        return B;
      }
      B = (B | (this.buf[this.pos] & 127) << 7) >>> 0;
      if (this.buf[this.pos++] < 128) {
        return B;
      }
      B = (B | (this.buf[this.pos] & 127) << 14) >>> 0;
      if (this.buf[this.pos++] < 128) {
        return B;
      }
      B = (B | (this.buf[this.pos] & 127) << 21) >>> 0;
      if (this.buf[this.pos++] < 128) {
        return B;
      }
      B = (B | (this.buf[this.pos] & 15) << 28) >>> 0;
      if (this.buf[this.pos++] < 128) {
        return B;
      }
      if ((this.pos += 5) > this.len) {
        this.pos = this.len;
        throw hw(this, 10);
      }
      return B;
    };
  }();
  DY.prototype.int32 = function A() {
    return this.uint32() | 0;
  };
  DY.prototype.sint32 = function A() {
    var B = this.uint32();
    return B >>> 1 ^ -(B & 1) | 0;
  };
  function K$0() {
    var A = new YCB(0, 0);
    var B = 0;
    if (this.len - this.pos > 4) {
      for (; B < 4; ++B) {
        A.lo = (A.lo | (this.buf[this.pos] & 127) << B * 7) >>> 0;
        if (this.buf[this.pos++] < 128) {
          return A;
        }
      }
      A.lo = (A.lo | (this.buf[this.pos] & 127) << 28) >>> 0;
      A.hi = (A.hi | (this.buf[this.pos] & 127) >> 4) >>> 0;
      if (this.buf[this.pos++] < 128) {
        return A;
      }
      B = 0;
    } else {
      for (; B < 3; ++B) {
        if (this.pos >= this.len) {
          throw hw(this);
        }
        A.lo = (A.lo | (this.buf[this.pos] & 127) << B * 7) >>> 0;
        if (this.buf[this.pos++] < 128) {
          return A;
        }
      }
      A.lo = (A.lo | (this.buf[this.pos++] & 127) << B * 7) >>> 0;
      return A;
    }
    if (this.len - this.pos > 4) {
      for (; B < 5; ++B) {
        A.hi = (A.hi | (this.buf[this.pos] & 127) << B * 7 + 3) >>> 0;
        if (this.buf[this.pos++] < 128) {
          return A;
        }
      }
    } else {
      for (; B < 5; ++B) {
        if (this.pos >= this.len) {
          throw hw(this);
        }
        A.hi = (A.hi | (this.buf[this.pos] & 127) << B * 7 + 3) >>> 0;
        if (this.buf[this.pos++] < 128) {
          return A;
        }
      }
    }
    throw Error("invalid varint encoding");
  }
  DY.prototype.bool = function A() {
    return this.uint32() !== 0;
  };
  function Mx1(A, B) {
    return (A[B - 4] | A[B - 3] << 8 | A[B - 2] << 16 | A[B - 1] << 24) >>> 0;
  }
  DY.prototype.fixed32 = function A() {
    if (this.pos + 4 > this.len) {
      throw hw(this, 4);
    }
    return Mx1(this.buf, this.pos += 4);
  };
  DY.prototype.sfixed32 = function A() {
    if (this.pos + 4 > this.len) {
      throw hw(this, 4);
    }
    return Mx1(this.buf, this.pos += 4) | 0;
  };
  function GCB() {
    if (this.pos + 8 > this.len) {
      throw hw(this, 8);
    }
    return new YCB(Mx1(this.buf, this.pos += 4), Mx1(this.buf, this.pos += 4));
  }
  DY.prototype.float = function A() {
    if (this.pos + 4 > this.len) {
      throw hw(this, 4);
    }
    var B = fw.float.readFloatLE(this.buf, this.pos);
    this.pos += 4;
    return B;
  };
  DY.prototype.double = function A() {
    if (this.pos + 8 > this.len) {
      throw hw(this, 4);
    }
    var B = fw.float.readDoubleLE(this.buf, this.pos);
    this.pos += 8;
    return B;
  };
  DY.prototype.bytes = function A() {
    var B = this.uint32();
    var Q = this.pos;
    var Z = this.pos + B;
    if (Z > this.len) {
      throw hw(this, B);
    }
    this.pos += B;
    if (Array.isArray(this.buf)) {
      return this.buf.slice(Q, Z);
    }
    if (Q === Z) {
      var G = fw.Buffer;
      if (G) {
        return G.alloc(0);
      } else {
        return new this.buf.constructor(0);
      }
    }
    return this._slice.call(this.buf, Q, Z);
  };
  DY.prototype.string = function A() {
    var B = this.bytes();
    return a25.read(B, 0, B.length);
  };
  DY.prototype.skip = function A(B) {
    if (typeof B === "number") {
      if (this.pos + B > this.len) {
        throw hw(this, B);
      }
      this.pos += B;
    } else {
      do {
        if (this.pos >= this.len) {
          throw hw(this);
        }
      } while (this.buf[this.pos++] & 128);
    }
    return this;
  };
  DY.prototype.skipType = function (A) {
    switch (A) {
      case 0:
        this.skip();
        break;
      case 1:
        this.skip(8);
        break;
      case 2:
        this.skip(this.uint32());
        break;
      case 3:
        while ((A = this.uint32() & 7) !== 4) {
          this.skipType(A);
        }
        break;
      case 5:
        this.skip(4);
        break;
      default:
        throw Error("invalid wire type " + A + " at offset " + this.pos);
    }
    return this;
  };
  DY._configure = function (A) {
    H$0 = A;
    DY.create = ICB();
    H$0._configure();
    var B = fw.Long ? "toLong" : "toNumber";
    fw.merge(DY.prototype, {
      int64: function Q() {
        return K$0.call(this)[B](false);
      },
      uint64: function Q() {
        return K$0.call(this)[B](true);
      },
      sint64: function Q() {
        return K$0.call(this).zzDecode()[B](false);
      },
      fixed64: function Q() {
        return GCB.call(this)[B](true);
      },
      sfixed64: function Q() {
        return GCB.call(this)[B](false);
      }
    });
  };
}