(_X7, eDB) => {
  eDB.exports = v5;
  var QE = SM();
  var I$0;
  var Nx1 = QE.LongBits;
  var rDB = QE.base64;
  var oDB = QE.utf8;
  function _G1(A, B, Q) {
    this.fn = A;
    this.len = B;
    this.next = undefined;
    this.val = Q;
  }
  function J$0() {}
  function l25(A) {
    this.head = A.head;
    this.tail = A.tail;
    this.len = A.len;
    this.next = A.states;
  }
  function v5() {
    this.len = 0;
    this.head = new _G1(J$0, 0, 0);
    this.tail = this.head;
    this.states = null;
  }
  var tDB = function A() {
    if (QE.Buffer) {
      return function B() {
        return (v5.create = function Q() {
          return new I$0();
        })();
      };
    } else {
      return function B() {
        return new v5();
      };
    }
  };
  v5.create = tDB();
  v5.alloc = function A(B) {
    return new QE.Array(B);
  };
  if (QE.Array !== Array) {
    v5.alloc = QE.pool(v5.alloc, QE.Array.prototype.subarray);
  }
  v5.prototype._push = function A(B, Q, Z) {
    this.tail = this.tail.next = new _G1(B, Q, Z);
    this.len += Q;
    return this;
  };
  function X$0(A, B, Q) {
    B[Q] = A & 255;
  }
  function p25(A, B, Q) {
    while (A > 127) {
      B[Q++] = A & 127 | 128;
      A >>>= 7;
    }
    B[Q] = A;
  }
  function F$0(A, B) {
    this.len = A;
    this.next = undefined;
    this.val = B;
  }
  F$0.prototype = Object.create(_G1.prototype);
  F$0.prototype.fn = p25;
  v5.prototype.uint32 = function A(B) {
    this.len += (this.tail = this.tail.next = new F$0((B = B >>> 0) < 128 ? 1 : B < 16384 ? 2 : B < 2097152 ? 3 : B < 268435456 ? 4 : 5, B)).len;
    return this;
  };
  v5.prototype.int32 = function A(B) {
    if (B < 0) {
      return this._push(V$0, 10, Nx1.fromNumber(B));
    } else {
      return this.uint32(B);
    }
  };
  v5.prototype.sint32 = function A(B) {
    return this.uint32((B << 1 ^ B >> 31) >>> 0);
  };
  function V$0(A, B, Q) {
    while (A.hi) {
      B[Q++] = A.lo & 127 | 128;
      A.lo = (A.lo >>> 7 | A.hi << 25) >>> 0;
      A.hi >>>= 7;
    }
    while (A.lo > 127) {
      B[Q++] = A.lo & 127 | 128;
      A.lo = A.lo >>> 7;
    }
    B[Q++] = A.lo;
  }
  v5.prototype.uint64 = function A(B) {
    var Q = Nx1.from(B);
    return this._push(V$0, Q.length(), Q);
  };
  v5.prototype.int64 = v5.prototype.uint64;
  v5.prototype.sint64 = function A(B) {
    var Q = Nx1.from(B).zzEncode();
    return this._push(V$0, Q.length(), Q);
  };
  v5.prototype.bool = function A(B) {
    return this._push(X$0, 1, B ? 1 : 0);
  };
  function W$0(A, B, Q) {
    B[Q] = A & 255;
    B[Q + 1] = A >>> 8 & 255;
    B[Q + 2] = A >>> 16 & 255;
    B[Q + 3] = A >>> 24;
  }
  v5.prototype.fixed32 = function A(B) {
    return this._push(W$0, 4, B >>> 0);
  };
  v5.prototype.sfixed32 = v5.prototype.fixed32;
  v5.prototype.fixed64 = function A(B) {
    var Q = Nx1.from(B);
    return this._push(W$0, 4, Q.lo)._push(W$0, 4, Q.hi);
  };
  v5.prototype.sfixed64 = v5.prototype.fixed64;
  v5.prototype.float = function A(B) {
    return this._push(QE.float.writeFloatLE, 4, B);
  };
  v5.prototype.double = function A(B) {
    return this._push(QE.float.writeDoubleLE, 8, B);
  };
  var i25 = QE.Array.prototype.set ? function A(B, Q, Z) {
    Q.set(B, Z);
  } : function A(B, Q, Z) {
    for (var G = 0; G < B.length; ++G) {
      Q[Z + G] = B[G];
    }
  };
  v5.prototype.bytes = function A(B) {
    var Q = B.length >>> 0;
    if (!Q) {
      return this._push(X$0, 1, 0);
    }
    if (QE.isString(B)) {
      var Z = v5.alloc(Q = rDB.length(B));
      rDB.decode(B, Z, 0);
      B = Z;
    }
    return this.uint32(Q)._push(i25, Q, B);
  };
  v5.prototype.string = function A(B) {
    var Q = oDB.length(B);
    if (Q) {
      return this.uint32(Q)._push(oDB.write, Q, B);
    } else {
      return this._push(X$0, 1, 0);
    }
  };
  v5.prototype.fork = function A() {
    this.states = new l25(this);
    this.head = this.tail = new _G1(J$0, 0, 0);
    this.len = 0;
    return this;
  };
  v5.prototype.reset = function A() {
    if (this.states) {
      this.head = this.states.head;
      this.tail = this.states.tail;
      this.len = this.states.len;
      this.states = this.states.next;
    } else {
      this.head = this.tail = new _G1(J$0, 0, 0);
      this.len = 0;
    }
    return this;
  };
  v5.prototype.ldelim = function A() {
    var B = this.head;
    var Q = this.tail;
    var Z = this.len;
    this.reset().uint32(Z);
    if (Z) {
      this.tail.next = B.next;
      this.tail = Q;
      this.len += Z;
    }
    return this;
  };
  v5.prototype.finish = function A() {
    var B = this.head.next;
    var Q = this.constructor.alloc(this.len);
    var Z = 0;
    while (B) {
      B.fn(B.val, Q, Z);
      Z += B.len;
      B = B.next;
    }
    return Q;
  };
  v5._configure = function (A) {
    I$0 = A;
    v5.create = tDB();
    I$0._configure();
  };
}