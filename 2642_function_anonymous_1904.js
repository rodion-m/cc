(xX7, BCB) => {
  BCB.exports = jM;
  var ACB = Lx1();
  (jM.prototype = Object.create(ACB.prototype)).constructor = jM;
  var rx = SM();
  function jM() {
    ACB.call(this);
  }
  jM._configure = function () {
    jM.alloc = rx._Buffer_allocUnsafe;
    jM.writeBytesBuffer = rx.Buffer && rx.Buffer.prototype instanceof Uint8Array && rx.Buffer.prototype.set.name === "set" ? function A(B, Q, Z) {
      Q.set(B, Z);
    } : function A(B, Q, Z) {
      if (B.copy) {
        B.copy(Q, Z, 0, B.length);
      } else {
        for (var G = 0; G < B.length;) {
          Q[Z++] = B[G++];
        }
      }
    };
  };
  jM.prototype.bytes = function A(B) {
    if (rx.isString(B)) {
      B = rx._Buffer_from(B, "base64");
    }
    var Q = B.length >>> 0;
    this.uint32(Q);
    if (Q) {
      this._push(jM.writeBytesBuffer, Q, B);
    }
    return this;
  };
  function n25(A, B, Q) {
    if (A.length < 40) {
      rx.utf8.write(A, B, Q);
    } else if (B.utf8Write) {
      B.utf8Write(A, Q);
    } else {
      B.write(A, Q);
    }
  }
  jM.prototype.string = function A(B) {
    var Q = rx.Buffer.byteLength(B);
    this.uint32(Q);
    if (Q) {
      this._push(n25, Q, B);
    }
    return this;
  };
  jM._configure();
}