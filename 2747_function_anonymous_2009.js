(IY1, sw0) => {
  (function (A, B) {
    function Q(Z) {
      if ("default" in Z) {
        return Z.default;
      } else {
        return Z;
      }
    }
    if (typeof define === "function" && define.amd) {
      define([], function () {
        var Z = {};
        B(Z);
        return Q(Z);
      });
    } else if (typeof IY1 === "object") {
      B(IY1);
      if (typeof sw0 === "object") {
        sw0.exports = Q(IY1);
      }
    } else {
      (function () {
        var Z = {};
        B(Z);
        A.Long = Q(Z);
      })();
    }
  })(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : IY1, function (A) {
    Object.defineProperty(A, "__esModule", {
      value: true
    });
    A.default = undefined;
    var B = null;
    try {
      B = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 13, 2, 96, 0, 1, 127, 96, 4, 127, 127, 127, 127, 1, 127, 3, 7, 6, 0, 1, 1, 1, 1, 1, 6, 6, 1, 127, 1, 65, 0, 11, 7, 50, 6, 3, 109, 117, 108, 0, 1, 5, 100, 105, 118, 95, 115, 0, 2, 5, 100, 105, 118, 95, 117, 0, 3, 5, 114, 101, 109, 95, 115, 0, 4, 5, 114, 101, 109, 95, 117, 0, 5, 8, 103, 101, 116, 95, 104, 105, 103, 104, 0, 0, 10, 191, 1, 6, 4, 0, 35, 0, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 126, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 127, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 128, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 129, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 130, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11])), {}).exports;
    } catch {}
    function Q(m, S, a) {
      this.low = m | 0;
      this.high = S | 0;
      this.unsigned = !!a;
    }
    Q.prototype.__isLong__;
    Object.defineProperty(Q.prototype, "__isLong__", {
      value: true
    });
    function Z(m) {
      return (m && m.__isLong__) === true;
    }
    function G(m) {
      var S = Math.clz32(m & -m);
      if (m) {
        return 31 - S;
      } else {
        return S;
      }
    }
    Q.isLong = Z;
    var Y = {};
    var I = {};
    function W(m, S) {
      var a;
      var W1;
      var I1;
      if (S) {
        m >>>= 0;
        if (I1 = m >= 0 && m < 256) {
          W1 = I[m];
          if (W1) {
            return W1;
          }
        }
        a = X(m, 0, true);
        if (I1) {
          I[m] = a;
        }
        return a;
      } else {
        m |= 0;
        if (I1 = m >= -128 && m < 128) {
          W1 = Y[m];
          if (W1) {
            return W1;
          }
        }
        a = X(m, m < 0 ? -1 : 0, false);
        if (I1) {
          Y[m] = a;
        }
        return a;
      }
    }
    Q.fromInt = W;
    function J(m, S) {
      if (isNaN(m)) {
        if (S) {
          return T;
        } else {
          return N;
        }
      }
      if (S) {
        if (m < 0) {
          return T;
        }
        if (m >= C) {
          return j;
        }
      } else {
        if (m <= -w) {
          return l;
        }
        if (m + 1 >= w) {
          return b;
        }
      }
      if (m < 0) {
        return J(-m, S).neg();
      }
      return X(m % D | 0, m / D | 0, S);
    }
    Q.fromNumber = J;
    function X(m, S, a) {
      return new Q(m, S, a);
    }
    Q.fromBits = X;
    var F = Math.pow;
    function V(m, S, a) {
      if (m.length === 0) {
        throw Error("empty string");
      }
      if (typeof S === "number") {
        a = S;
        S = false;
      } else {
        S = !!S;
      }
      if (m === "NaN" || m === "Infinity" || m === "+Infinity" || m === "-Infinity") {
        if (S) {
          return T;
        } else {
          return N;
        }
      }
      a = a || 10;
      if (a < 2 || a > 36) {
        throw RangeError("radix");
      }
      var W1;
      if ((W1 = m.indexOf("-")) > 0) {
        throw Error("interior hyphen");
      } else if (W1 === 0) {
        return V(m.substring(1), S, a).neg();
      }
      var I1 = J(F(a, 8));
      var P1 = N;
      for (var n1 = 0; n1 < m.length; n1 += 8) {
        var Y0 = Math.min(8, m.length - n1);
        var R0 = parseInt(m.substring(n1, n1 + Y0), a);
        if (Y0 < 8) {
          var q0 = J(F(a, Y0));
          P1 = P1.mul(q0).add(J(R0));
        } else {
          P1 = P1.mul(I1);
          P1 = P1.add(J(R0));
        }
      }
      P1.unsigned = S;
      return P1;
    }
    Q.fromString = V;
    function K(m, S) {
      if (typeof m === "number") {
        return J(m, S);
      }
      if (typeof m === "string") {
        return V(m, S);
      }
      return X(m.low, m.high, typeof S === "boolean" ? S : m.unsigned);
    }
    Q.fromValue = K;
    var H = 65536;
    var z = 16777216;
    var D = H * H;
    var C = D * D;
    var w = C / 2;
    var L = W(z);
    var N = W(0);
    Q.ZERO = N;
    var T = W(0, true);
    Q.UZERO = T;
    var M = W(1);
    Q.ONE = M;
    var P = W(1, true);
    Q.UONE = P;
    var _ = W(-1);
    Q.NEG_ONE = _;
    var b = X(-1, 2147483647, false);
    Q.MAX_VALUE = b;
    var j = X(-1, -1, true);
    Q.MAX_UNSIGNED_VALUE = j;
    var l = X(0, -2147483648, false);
    Q.MIN_VALUE = l;
    var u = Q.prototype;
    u.toInt = function m() {
      if (this.unsigned) {
        return this.low >>> 0;
      } else {
        return this.low;
      }
    };
    u.toNumber = function m() {
      if (this.unsigned) {
        return (this.high >>> 0) * D + (this.low >>> 0);
      }
      return this.high * D + (this.low >>> 0);
    };
    u.toString = function m(S) {
      S = S || 10;
      if (S < 2 || S > 36) {
        throw RangeError("radix");
      }
      if (this.isZero()) {
        return "0";
      }
      if (this.isNegative()) {
        if (this.eq(l)) {
          var a = J(S);
          var W1 = this.div(a);
          var I1 = W1.mul(a).sub(this);
          return W1.toString(S) + I1.toInt().toString(S);
        } else {
          return "-" + this.neg().toString(S);
        }
      }
      var P1 = J(F(S, 6), this.unsigned);
      var n1 = this;
      var Y0 = "";
      while (true) {
        var R0 = n1.div(P1);
        var q0 = n1.sub(R0.mul(P1)).toInt() >>> 0;
        var H1 = q0.toString(S);
        n1 = R0;
        if (n1.isZero()) {
          return H1 + Y0;
        } else {
          while (H1.length < 6) {
            H1 = "0" + H1;
          }
          Y0 = "" + H1 + Y0;
        }
      }
    };
    u.getHighBits = function m() {
      return this.high;
    };
    u.getHighBitsUnsigned = function m() {
      return this.high >>> 0;
    };
    u.getLowBits = function m() {
      return this.low;
    };
    u.getLowBitsUnsigned = function m() {
      return this.low >>> 0;
    };
    u.getNumBitsAbs = function m() {
      if (this.isNegative()) {
        if (this.eq(l)) {
          return 64;
        } else {
          return this.neg().getNumBitsAbs();
        }
      }
      var S = this.high != 0 ? this.high : this.low;
      for (var a = 31; a > 0; a--) {
        if ((S & 1 << a) != 0) {
          break;
        }
      }
      if (this.high != 0) {
        return a + 33;
      } else {
        return a + 1;
      }
    };
    u.isSafeInteger = function m() {
      var S = this.high >> 21;
      if (!S) {
        return true;
      }
      if (this.unsigned) {
        return false;
      }
      return S === -1 && (this.low !== 0 || this.high !== -2097152);
    };
    u.isZero = function m() {
      return this.high === 0 && this.low === 0;
    };
    u.eqz = u.isZero;
    u.isNegative = function m() {
      return !this.unsigned && this.high < 0;
    };
    u.isPositive = function m() {
      return this.unsigned || this.high >= 0;
    };
    u.isOdd = function m() {
      return (this.low & 1) === 1;
    };
    u.isEven = function m() {
      return (this.low & 1) === 0;
    };
    u.equals = function m(S) {
      if (!Z(S)) {
        S = K(S);
      }
      if (this.unsigned !== S.unsigned && this.high >>> 31 === 1 && S.high >>> 31 === 1) {
        return false;
      }
      return this.high === S.high && this.low === S.low;
    };
    u.eq = u.equals;
    u.notEquals = function m(S) {
      return !this.eq(S);
    };
    u.neq = u.notEquals;
    u.ne = u.notEquals;
    u.lessThan = function m(S) {
      return this.comp(S) < 0;
    };
    u.lt = u.lessThan;
    u.lessThanOrEqual = function m(S) {
      return this.comp(S) <= 0;
    };
    u.lte = u.lessThanOrEqual;
    u.le = u.lessThanOrEqual;
    u.greaterThan = function m(S) {
      return this.comp(S) > 0;
    };
    u.gt = u.greaterThan;
    u.greaterThanOrEqual = function m(S) {
      return this.comp(S) >= 0;
    };
    u.gte = u.greaterThanOrEqual;
    u.ge = u.greaterThanOrEqual;
    u.compare = function m(S) {
      if (!Z(S)) {
        S = K(S);
      }
      if (this.eq(S)) {
        return 0;
      }
      var a = this.isNegative();
      var W1 = S.isNegative();
      if (a && !W1) {
        return -1;
      }
      if (!a && W1) {
        return 1;
      }
      if (!this.unsigned) {
        if (this.sub(S).isNegative()) {
          return -1;
        } else {
          return 1;
        }
      }
      if (S.high >>> 0 > this.high >>> 0 || S.high === this.high && S.low >>> 0 > this.low >>> 0) {
        return -1;
      } else {
        return 1;
      }
    };
    u.comp = u.compare;
    u.negate = function m() {
      if (!this.unsigned && this.eq(l)) {
        return l;
      }
      return this.not().add(M);
    };
    u.neg = u.negate;
    u.add = function m(S) {
      if (!Z(S)) {
        S = K(S);
      }
      var a = this.high >>> 16;
      var W1 = this.high & 65535;
      var I1 = this.low >>> 16;
      var P1 = this.low & 65535;
      var n1 = S.high >>> 16;
      var Y0 = S.high & 65535;
      var R0 = S.low >>> 16;
      var q0 = S.low & 65535;
      var H1 = 0;
      var m1 = 0;
      var k1 = 0;
      var I0 = 0;
      I0 += P1 + q0;
      k1 += I0 >>> 16;
      I0 &= 65535;
      k1 += I1 + R0;
      m1 += k1 >>> 16;
      k1 &= 65535;
      m1 += W1 + Y0;
      H1 += m1 >>> 16;
      m1 &= 65535;
      H1 += a + n1;
      H1 &= 65535;
      return X(k1 << 16 | I0, H1 << 16 | m1, this.unsigned);
    };
    u.subtract = function m(S) {
      if (!Z(S)) {
        S = K(S);
      }
      return this.add(S.neg());
    };
    u.sub = u.subtract;
    u.multiply = function m(S) {
      if (this.isZero()) {
        return this;
      }
      if (!Z(S)) {
        S = K(S);
      }
      if (B) {
        var a = B.mul(this.low, this.high, S.low, S.high);
        return X(a, B.get_high(), this.unsigned);
      }
      if (S.isZero()) {
        if (this.unsigned) {
          return T;
        } else {
          return N;
        }
      }
      if (this.eq(l)) {
        if (S.isOdd()) {
          return l;
        } else {
          return N;
        }
      }
      if (S.eq(l)) {
        if (this.isOdd()) {
          return l;
        } else {
          return N;
        }
      }
      if (this.isNegative()) {
        if (S.isNegative()) {
          return this.neg().mul(S.neg());
        } else {
          return this.neg().mul(S).neg();
        }
      } else if (S.isNegative()) {
        return this.mul(S.neg()).neg();
      }
      if (this.lt(L) && S.lt(L)) {
        return J(this.toNumber() * S.toNumber(), this.unsigned);
      }
      var W1 = this.high >>> 16;
      var I1 = this.high & 65535;
      var P1 = this.low >>> 16;
      var n1 = this.low & 65535;
      var Y0 = S.high >>> 16;
      var R0 = S.high & 65535;
      var q0 = S.low >>> 16;
      var H1 = S.low & 65535;
      var m1 = 0;
      var k1 = 0;
      var I0 = 0;
      var F0 = 0;
      F0 += n1 * H1;
      I0 += F0 >>> 16;
      F0 &= 65535;
      I0 += P1 * H1;
      k1 += I0 >>> 16;
      I0 &= 65535;
      I0 += n1 * q0;
      k1 += I0 >>> 16;
      I0 &= 65535;
      k1 += I1 * H1;
      m1 += k1 >>> 16;
      k1 &= 65535;
      k1 += P1 * q0;
      m1 += k1 >>> 16;
      k1 &= 65535;
      k1 += n1 * R0;
      m1 += k1 >>> 16;
      k1 &= 65535;
      m1 += W1 * H1 + I1 * q0 + P1 * R0 + n1 * Y0;
      m1 &= 65535;
      return X(I0 << 16 | F0, m1 << 16 | k1, this.unsigned);
    };
    u.mul = u.multiply;
    u.divide = function m(S) {
      if (!Z(S)) {
        S = K(S);
      }
      if (S.isZero()) {
        throw Error("division by zero");
      }
      if (B) {
        if (!this.unsigned && this.high === -2147483648 && S.low === -1 && S.high === -1) {
          return this;
        }
        var a = (this.unsigned ? B.div_u : B.div_s)(this.low, this.high, S.low, S.high);
        return X(a, B.get_high(), this.unsigned);
      }
      if (this.isZero()) {
        if (this.unsigned) {
          return T;
        } else {
          return N;
        }
      }
      var W1;
      var I1;
      var P1;
      if (!this.unsigned) {
        if (this.eq(l)) {
          if (S.eq(M) || S.eq(_)) {
            return l;
          } else if (S.eq(l)) {
            return M;
          } else {
            var n1 = this.shr(1);
            W1 = n1.div(S).shl(1);
            if (W1.eq(N)) {
              if (S.isNegative()) {
                return M;
              } else {
                return _;
              }
            } else {
              I1 = this.sub(S.mul(W1));
              P1 = W1.add(I1.div(S));
              return P1;
            }
          }
        } else if (S.eq(l)) {
          if (this.unsigned) {
            return T;
          } else {
            return N;
          }
        }
        if (this.isNegative()) {
          if (S.isNegative()) {
            return this.neg().div(S.neg());
          }
          return this.neg().div(S).neg();
        } else if (S.isNegative()) {
          return this.div(S.neg()).neg();
        }
        P1 = N;
      } else {
        if (!S.unsigned) {
          S = S.toUnsigned();
        }
        if (S.gt(this)) {
          return T;
        }
        if (S.gt(this.shru(1))) {
          return P;
        }
        P1 = T;
      }
      I1 = this;
      while (I1.gte(S)) {
        W1 = Math.max(1, Math.floor(I1.toNumber() / S.toNumber()));
        var Y0 = Math.ceil(Math.log(W1) / Math.LN2);
        var R0 = Y0 <= 48 ? 1 : F(2, Y0 - 48);
        var q0 = J(W1);
        var H1 = q0.mul(S);
        while (H1.isNegative() || H1.gt(I1)) {
          W1 -= R0;
          q0 = J(W1, this.unsigned);
          H1 = q0.mul(S);
        }
        if (q0.isZero()) {
          q0 = M;
        }
        P1 = P1.add(q0);
        I1 = I1.sub(H1);
      }
      return P1;
    };
    u.div = u.divide;
    u.modulo = function m(S) {
      if (!Z(S)) {
        S = K(S);
      }
      if (B) {
        var a = (this.unsigned ? B.rem_u : B.rem_s)(this.low, this.high, S.low, S.high);
        return X(a, B.get_high(), this.unsigned);
      }
      return this.sub(this.div(S).mul(S));
    };
    u.mod = u.modulo;
    u.rem = u.modulo;
    u.not = function m() {
      return X(~this.low, ~this.high, this.unsigned);
    };
    u.countLeadingZeros = function m() {
      if (this.high) {
        return Math.clz32(this.high);
      } else {
        return Math.clz32(this.low) + 32;
      }
    };
    u.clz = u.countLeadingZeros;
    u.countTrailingZeros = function m() {
      if (this.low) {
        return G(this.low);
      } else {
        return G(this.high) + 32;
      }
    };
    u.ctz = u.countTrailingZeros;
    u.and = function m(S) {
      if (!Z(S)) {
        S = K(S);
      }
      return X(this.low & S.low, this.high & S.high, this.unsigned);
    };
    u.or = function m(S) {
      if (!Z(S)) {
        S = K(S);
      }
      return X(this.low | S.low, this.high | S.high, this.unsigned);
    };
    u.xor = function m(S) {
      if (!Z(S)) {
        S = K(S);
      }
      return X(this.low ^ S.low, this.high ^ S.high, this.unsigned);
    };
    u.shiftLeft = function m(S) {
      if (Z(S)) {
        S = S.toInt();
      }
      if ((S &= 63) === 0) {
        return this;
      } else if (S < 32) {
        return X(this.low << S, this.high << S | this.low >>> 32 - S, this.unsigned);
      } else {
        return X(0, this.low << S - 32, this.unsigned);
      }
    };
    u.shl = u.shiftLeft;
    u.shiftRight = function m(S) {
      if (Z(S)) {
        S = S.toInt();
      }
      if ((S &= 63) === 0) {
        return this;
      } else if (S < 32) {
        return X(this.low >>> S | this.high << 32 - S, this.high >> S, this.unsigned);
      } else {
        return X(this.high >> S - 32, this.high >= 0 ? 0 : -1, this.unsigned);
      }
    };
    u.shr = u.shiftRight;
    u.shiftRightUnsigned = function m(S) {
      if (Z(S)) {
        S = S.toInt();
      }
      if ((S &= 63) === 0) {
        return this;
      }
      if (S < 32) {
        return X(this.low >>> S | this.high << 32 - S, this.high >>> S, this.unsigned);
      }
      if (S === 32) {
        return X(this.high, 0, this.unsigned);
      }
      return X(this.high >>> S - 32, 0, this.unsigned);
    };
    u.shru = u.shiftRightUnsigned;
    u.shr_u = u.shiftRightUnsigned;
    u.rotateLeft = function m(S) {
      var a;
      if (Z(S)) {
        S = S.toInt();
      }
      if ((S &= 63) === 0) {
        return this;
      }
      if (S === 32) {
        return X(this.high, this.low, this.unsigned);
      }
      if (S < 32) {
        a = 32 - S;
        return X(this.low << S | this.high >>> a, this.high << S | this.low >>> a, this.unsigned);
      }
      S -= 32;
      a = 32 - S;
      return X(this.high << S | this.low >>> a, this.low << S | this.high >>> a, this.unsigned);
    };
    u.rotl = u.rotateLeft;
    u.rotateRight = function m(S) {
      var a;
      if (Z(S)) {
        S = S.toInt();
      }
      if ((S &= 63) === 0) {
        return this;
      }
      if (S === 32) {
        return X(this.high, this.low, this.unsigned);
      }
      if (S < 32) {
        a = 32 - S;
        return X(this.high << a | this.low >>> S, this.low << a | this.high >>> S, this.unsigned);
      }
      S -= 32;
      a = 32 - S;
      return X(this.low << a | this.high >>> S, this.high << a | this.low >>> S, this.unsigned);
    };
    u.rotr = u.rotateRight;
    u.toSigned = function m() {
      if (!this.unsigned) {
        return this;
      }
      return X(this.low, this.high, false);
    };
    u.toUnsigned = function m() {
      if (this.unsigned) {
        return this;
      }
      return X(this.low, this.high, true);
    };
    u.toBytes = function m(S) {
      if (S) {
        return this.toBytesLE();
      } else {
        return this.toBytesBE();
      }
    };
    u.toBytesLE = function m() {
      var S = this.high;
      var a = this.low;
      return [a & 255, a >>> 8 & 255, a >>> 16 & 255, a >>> 24, S & 255, S >>> 8 & 255, S >>> 16 & 255, S >>> 24];
    };
    u.toBytesBE = function m() {
      var S = this.high;
      var a = this.low;
      return [S >>> 24, S >>> 16 & 255, S >>> 8 & 255, S & 255, a >>> 24, a >>> 16 & 255, a >>> 8 & 255, a & 255];
    };
    Q.fromBytes = function m(S, a, W1) {
      if (W1) {
        return Q.fromBytesLE(S, a);
      } else {
        return Q.fromBytesBE(S, a);
      }
    };
    Q.fromBytesLE = function m(S, a) {
      return new Q(S[0] | S[1] << 8 | S[2] << 16 | S[3] << 24, S[4] | S[5] << 8 | S[6] << 16 | S[7] << 24, a);
    };
    Q.fromBytesBE = function m(S, a) {
      return new Q(S[4] << 24 | S[5] << 16 | S[6] << 8 | S[7], S[0] << 24 | S[1] << 16 | S[2] << 8 | S[3], a);
    };
    if (typeof BigInt === "function") {
      Q.fromBigInt = function m(S, a) {
        var W1 = Number(BigInt.asIntN(32, S));
        var I1 = Number(BigInt.asIntN(32, S >> BigInt(32)));
        return X(W1, I1, a);
      };
      Q.fromValue = function m(S, a) {
        if (typeof S === "bigint") {
          return fromBigInt(S, a);
        }
        return K(S, a);
      };
      u.toBigInt = function m() {
        var S = BigInt(this.low >>> 0);
        var a = BigInt(this.unsigned ? this.high >>> 0 : this.high);
        return a << BigInt(32) | S;
      };
    }
    var o = A.default = Q;
  });
}