(yX7, iDB) => {
  iDB.exports = iW;
  var kG1 = SM();
  function iW(A, B) {
    this.lo = A >>> 0;
    this.hi = B >>> 0;
  }
  var hm = iW.zero = new iW(0, 0);
  hm.toNumber = function () {
    return 0;
  };
  hm.zzEncode = hm.zzDecode = function () {
    return this;
  };
  hm.length = function () {
    return 1;
  };
  var c25 = iW.zeroHash = "\0\0\0\0\0\0\0\0";
  iW.fromNumber = function A(B) {
    if (B === 0) {
      return hm;
    }
    var Q = B < 0;
    if (Q) {
      B = -B;
    }
    var Z = B >>> 0;
    var G = (B - Z) / 4294967296 >>> 0;
    if (Q) {
      G = ~G >>> 0;
      Z = ~Z >>> 0;
      if (++Z > 4294967295) {
        Z = 0;
        if (++G > 4294967295) {
          G = 0;
        }
      }
    }
    return new iW(Z, G);
  };
  iW.from = function A(B) {
    if (typeof B === "number") {
      return iW.fromNumber(B);
    }
    if (kG1.isString(B)) {
      if (kG1.Long) {
        B = kG1.Long.fromString(B);
      } else {
        return iW.fromNumber(parseInt(B, 10));
      }
    }
    if (B.low || B.high) {
      return new iW(B.low >>> 0, B.high >>> 0);
    } else {
      return hm;
    }
  };
  iW.prototype.toNumber = function A(B) {
    if (!B && this.hi >>> 31) {
      var Q = ~this.lo + 1 >>> 0;
      var Z = ~this.hi >>> 0;
      if (!Q) {
        Z = Z + 1 >>> 0;
      }
      return -(Q + Z * 4294967296);
    }
    return this.lo + this.hi * 4294967296;
  };
  iW.prototype.toLong = function A(B) {
    if (kG1.Long) {
      return new kG1.Long(this.lo | 0, this.hi | 0, Boolean(B));
    } else {
      return {
        low: this.lo | 0,
        high: this.hi | 0,
        unsigned: Boolean(B)
      };
    }
  };
  var sx = String.prototype.charCodeAt;
  iW.fromHash = function A(B) {
    if (B === c25) {
      return hm;
    }
    return new iW((sx.call(B, 0) | sx.call(B, 1) << 8 | sx.call(B, 2) << 16 | sx.call(B, 3) << 24) >>> 0, (sx.call(B, 4) | sx.call(B, 5) << 8 | sx.call(B, 6) << 16 | sx.call(B, 7) << 24) >>> 0);
  };
  iW.prototype.toHash = function A() {
    return String.fromCharCode(this.lo & 255, this.lo >>> 8 & 255, this.lo >>> 16 & 255, this.lo >>> 24, this.hi & 255, this.hi >>> 8 & 255, this.hi >>> 16 & 255, this.hi >>> 24);
  };
  iW.prototype.zzEncode = function A() {
    var B = this.hi >> 31;
    this.hi = ((this.hi << 1 | this.lo >>> 31) ^ B) >>> 0;
    this.lo = (this.lo << 1 ^ B) >>> 0;
    return this;
  };
  iW.prototype.zzDecode = function A() {
    var B = -(this.lo & 1);
    this.lo = ((this.lo >>> 1 | this.hi << 31) ^ B) >>> 0;
    this.hi = (this.hi >>> 1 ^ B) >>> 0;
    return this;
  };
  iW.prototype.length = function A() {
    var B = this.lo;
    var Q = (this.lo >>> 28 | this.hi << 4) >>> 0;
    var Z = this.hi >>> 24;
    if (Z === 0) {
      if (Q === 0) {
        if (B < 16384) {
          if (B < 128) {
            return 1;
          } else {
            return 2;
          }
        } else if (B < 2097152) {
          return 3;
        } else {
          return 4;
        }
      } else if (Q < 16384) {
        if (Q < 128) {
          return 5;
        } else {
          return 6;
        }
      } else if (Q < 2097152) {
        return 7;
      } else {
        return 8;
      }
    } else if (Z < 128) {
      return 9;
    } else {
      return 10;
    }
  };
}