(nL7, jSB) => {
  var rW = _4();
  b5();
  jSB.exports = rW.cipher = rW.cipher || {};
  rW.cipher.algorithms = rW.cipher.algorithms || {};
  rW.cipher.createCipher = function (A, B) {
    var Q = A;
    if (typeof Q === "string") {
      Q = rW.cipher.getAlgorithm(Q);
      if (Q) {
        Q = Q();
      }
    }
    if (!Q) {
      throw new Error("Unsupported algorithm: " + A);
    }
    return new rW.cipher.BlockCipher({
      algorithm: Q,
      key: B,
      decrypt: false
    });
  };
  rW.cipher.createDecipher = function (A, B) {
    var Q = A;
    if (typeof Q === "string") {
      Q = rW.cipher.getAlgorithm(Q);
      if (Q) {
        Q = Q();
      }
    }
    if (!Q) {
      throw new Error("Unsupported algorithm: " + A);
    }
    return new rW.cipher.BlockCipher({
      algorithm: Q,
      key: B,
      decrypt: true
    });
  };
  rW.cipher.registerAlgorithm = function (A, B) {
    A = A.toUpperCase();
    rW.cipher.algorithms[A] = B;
  };
  rW.cipher.getAlgorithm = function (A) {
    A = A.toUpperCase();
    if (A in rW.cipher.algorithms) {
      return rW.cipher.algorithms[A];
    }
    return null;
  };
  var CL0 = rW.cipher.BlockCipher = function (A) {
    this.algorithm = A.algorithm;
    this.mode = this.algorithm.mode;
    this.blockSize = this.mode.blockSize;
    this._finish = false;
    this._input = null;
    this.output = null;
    this._op = A.decrypt ? this.mode.decrypt : this.mode.encrypt;
    this._decrypt = A.decrypt;
    this.algorithm.initialize(A);
  };
  CL0.prototype.start = function (A) {
    A = A || {};
    var B = {};
    for (var Q in A) {
      B[Q] = A[Q];
    }
    B.decrypt = this._decrypt;
    this._finish = false;
    this._input = rW.util.createBuffer();
    this.output = A.output || rW.util.createBuffer();
    this.mode.start(B);
  };
  CL0.prototype.update = function (A) {
    if (A) {
      this._input.putBuffer(A);
    }
    while (!this._op.call(this.mode, this._input, this.output, this._finish) && !this._finish);
    this._input.compact();
  };
  CL0.prototype.finish = function (A) {
    if (A && (this.mode.name === "ECB" || this.mode.name === "CBC")) {
      this.mode.pad = function (Q) {
        return A(this.blockSize, Q, false);
      };
      this.mode.unpad = function (Q) {
        return A(this.blockSize, Q, true);
      };
    }
    var B = {
      decrypt: this._decrypt
    };
    B.overflow = this._input.length() % this.blockSize;
    if (!this._decrypt && this.mode.pad) {
      if (!this.mode.pad(this._input, B)) {
        return false;
      }
    }
    this._finish = true;
    this.update();
    if (this._decrypt && this.mode.unpad) {
      if (!this.mode.unpad(this.output, B)) {
        return false;
      }
    }
    if (this.mode.afterFinish) {
      if (!this.mode.afterFinish(this.output, B)) {
        return false;
      }
    }
    return true;
  };
}