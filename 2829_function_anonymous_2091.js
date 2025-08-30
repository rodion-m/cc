(aL7, ySB) => {
  var oW = _4();
  b5();
  oW.cipher = oW.cipher || {};
  var D6 = ySB.exports = oW.cipher.modes = oW.cipher.modes || {};
  D6.ecb = function (A) {
    A = A || {};
    this.name = "ECB";
    this.cipher = A.cipher;
    this.blockSize = A.blockSize || 16;
    this._ints = this.blockSize / 4;
    this._inBlock = new Array(this._ints);
    this._outBlock = new Array(this._ints);
  };
  D6.ecb.prototype.start = function (A) {};
  D6.ecb.prototype.encrypt = function (A, B, Q) {
    if (A.length() < this.blockSize && (!Q || !(A.length() > 0))) {
      return true;
    }
    for (var Z = 0; Z < this._ints; ++Z) {
      this._inBlock[Z] = A.getInt32();
    }
    this.cipher.encrypt(this._inBlock, this._outBlock);
    for (var Z = 0; Z < this._ints; ++Z) {
      B.putInt32(this._outBlock[Z]);
    }
  };
  D6.ecb.prototype.decrypt = function (A, B, Q) {
    if (A.length() < this.blockSize && (!Q || !(A.length() > 0))) {
      return true;
    }
    for (var Z = 0; Z < this._ints; ++Z) {
      this._inBlock[Z] = A.getInt32();
    }
    this.cipher.decrypt(this._inBlock, this._outBlock);
    for (var Z = 0; Z < this._ints; ++Z) {
      B.putInt32(this._outBlock[Z]);
    }
  };
  D6.ecb.prototype.pad = function (A, B) {
    var Q = A.length() === this.blockSize ? this.blockSize : this.blockSize - A.length();
    A.fillWithByte(Q, Q);
    return true;
  };
  D6.ecb.prototype.unpad = function (A, B) {
    if (B.overflow > 0) {
      return false;
    }
    var Q = A.length();
    var Z = A.at(Q - 1);
    if (Z > this.blockSize << 2) {
      return false;
    }
    A.truncate(Z);
    return true;
  };
  D6.cbc = function (A) {
    A = A || {};
    this.name = "CBC";
    this.cipher = A.cipher;
    this.blockSize = A.blockSize || 16;
    this._ints = this.blockSize / 4;
    this._inBlock = new Array(this._ints);
    this._outBlock = new Array(this._ints);
  };
  D6.cbc.prototype.start = function (A) {
    if (A.iv === null) {
      if (!this._prev) {
        throw new Error("Invalid IV parameter.");
      }
      this._iv = this._prev.slice(0);
    } else if (!("iv" in A)) {
      throw new Error("Invalid IV parameter.");
    } else {
      this._iv = yb1(A.iv, this.blockSize);
      this._prev = this._iv.slice(0);
    }
  };
  D6.cbc.prototype.encrypt = function (A, B, Q) {
    if (A.length() < this.blockSize && (!Q || !(A.length() > 0))) {
      return true;
    }
    for (var Z = 0; Z < this._ints; ++Z) {
      this._inBlock[Z] = this._prev[Z] ^ A.getInt32();
    }
    this.cipher.encrypt(this._inBlock, this._outBlock);
    for (var Z = 0; Z < this._ints; ++Z) {
      B.putInt32(this._outBlock[Z]);
    }
    this._prev = this._outBlock;
  };
  D6.cbc.prototype.decrypt = function (A, B, Q) {
    if (A.length() < this.blockSize && (!Q || !(A.length() > 0))) {
      return true;
    }
    for (var Z = 0; Z < this._ints; ++Z) {
      this._inBlock[Z] = A.getInt32();
    }
    this.cipher.decrypt(this._inBlock, this._outBlock);
    for (var Z = 0; Z < this._ints; ++Z) {
      B.putInt32(this._prev[Z] ^ this._outBlock[Z]);
    }
    this._prev = this._inBlock.slice(0);
  };
  D6.cbc.prototype.pad = function (A, B) {
    var Q = A.length() === this.blockSize ? this.blockSize : this.blockSize - A.length();
    A.fillWithByte(Q, Q);
    return true;
  };
  D6.cbc.prototype.unpad = function (A, B) {
    if (B.overflow > 0) {
      return false;
    }
    var Q = A.length();
    var Z = A.at(Q - 1);
    if (Z > this.blockSize << 2) {
      return false;
    }
    A.truncate(Z);
    return true;
  };
  D6.cfb = function (A) {
    A = A || {};
    this.name = "CFB";
    this.cipher = A.cipher;
    this.blockSize = A.blockSize || 16;
    this._ints = this.blockSize / 4;
    this._inBlock = null;
    this._outBlock = new Array(this._ints);
    this._partialBlock = new Array(this._ints);
    this._partialOutput = oW.util.createBuffer();
    this._partialBytes = 0;
  };
  D6.cfb.prototype.start = function (A) {
    if (!("iv" in A)) {
      throw new Error("Invalid IV parameter.");
    }
    this._iv = yb1(A.iv, this.blockSize);
    this._inBlock = this._iv.slice(0);
    this._partialBytes = 0;
  };
  D6.cfb.prototype.encrypt = function (A, B, Q) {
    var Z = A.length();
    if (Z === 0) {
      return true;
    }
    this.cipher.encrypt(this._inBlock, this._outBlock);
    if (this._partialBytes === 0 && Z >= this.blockSize) {
      for (var G = 0; G < this._ints; ++G) {
        this._inBlock[G] = A.getInt32() ^ this._outBlock[G];
        B.putInt32(this._inBlock[G]);
      }
      return;
    }
    var Y = (this.blockSize - Z) % this.blockSize;
    if (Y > 0) {
      Y = this.blockSize - Y;
    }
    this._partialOutput.clear();
    for (var G = 0; G < this._ints; ++G) {
      this._partialBlock[G] = A.getInt32() ^ this._outBlock[G];
      this._partialOutput.putInt32(this._partialBlock[G]);
    }
    if (Y > 0) {
      A.read -= this.blockSize;
    } else {
      for (var G = 0; G < this._ints; ++G) {
        this._inBlock[G] = this._partialBlock[G];
      }
    }
    if (this._partialBytes > 0) {
      this._partialOutput.getBytes(this._partialBytes);
    }
    if (Y > 0 && !Q) {
      B.putBytes(this._partialOutput.getBytes(Y - this._partialBytes));
      this._partialBytes = Y;
      return true;
    }
    B.putBytes(this._partialOutput.getBytes(Z - this._partialBytes));
    this._partialBytes = 0;
  };
  D6.cfb.prototype.decrypt = function (A, B, Q) {
    var Z = A.length();
    if (Z === 0) {
      return true;
    }
    this.cipher.encrypt(this._inBlock, this._outBlock);
    if (this._partialBytes === 0 && Z >= this.blockSize) {
      for (var G = 0; G < this._ints; ++G) {
        this._inBlock[G] = A.getInt32();
        B.putInt32(this._inBlock[G] ^ this._outBlock[G]);
      }
      return;
    }
    var Y = (this.blockSize - Z) % this.blockSize;
    if (Y > 0) {
      Y = this.blockSize - Y;
    }
    this._partialOutput.clear();
    for (var G = 0; G < this._ints; ++G) {
      this._partialBlock[G] = A.getInt32();
      this._partialOutput.putInt32(this._partialBlock[G] ^ this._outBlock[G]);
    }
    if (Y > 0) {
      A.read -= this.blockSize;
    } else {
      for (var G = 0; G < this._ints; ++G) {
        this._inBlock[G] = this._partialBlock[G];
      }
    }
    if (this._partialBytes > 0) {
      this._partialOutput.getBytes(this._partialBytes);
    }
    if (Y > 0 && !Q) {
      B.putBytes(this._partialOutput.getBytes(Y - this._partialBytes));
      this._partialBytes = Y;
      return true;
    }
    B.putBytes(this._partialOutput.getBytes(Z - this._partialBytes));
    this._partialBytes = 0;
  };
  D6.ofb = function (A) {
    A = A || {};
    this.name = "OFB";
    this.cipher = A.cipher;
    this.blockSize = A.blockSize || 16;
    this._ints = this.blockSize / 4;
    this._inBlock = null;
    this._outBlock = new Array(this._ints);
    this._partialOutput = oW.util.createBuffer();
    this._partialBytes = 0;
  };
  D6.ofb.prototype.start = function (A) {
    if (!("iv" in A)) {
      throw new Error("Invalid IV parameter.");
    }
    this._iv = yb1(A.iv, this.blockSize);
    this._inBlock = this._iv.slice(0);
    this._partialBytes = 0;
  };
  D6.ofb.prototype.encrypt = function (A, B, Q) {
    var Z = A.length();
    if (A.length() === 0) {
      return true;
    }
    this.cipher.encrypt(this._inBlock, this._outBlock);
    if (this._partialBytes === 0 && Z >= this.blockSize) {
      for (var G = 0; G < this._ints; ++G) {
        B.putInt32(A.getInt32() ^ this._outBlock[G]);
        this._inBlock[G] = this._outBlock[G];
      }
      return;
    }
    var Y = (this.blockSize - Z) % this.blockSize;
    if (Y > 0) {
      Y = this.blockSize - Y;
    }
    this._partialOutput.clear();
    for (var G = 0; G < this._ints; ++G) {
      this._partialOutput.putInt32(A.getInt32() ^ this._outBlock[G]);
    }
    if (Y > 0) {
      A.read -= this.blockSize;
    } else {
      for (var G = 0; G < this._ints; ++G) {
        this._inBlock[G] = this._outBlock[G];
      }
    }
    if (this._partialBytes > 0) {
      this._partialOutput.getBytes(this._partialBytes);
    }
    if (Y > 0 && !Q) {
      B.putBytes(this._partialOutput.getBytes(Y - this._partialBytes));
      this._partialBytes = Y;
      return true;
    }
    B.putBytes(this._partialOutput.getBytes(Z - this._partialBytes));
    this._partialBytes = 0;
  };
  D6.ofb.prototype.decrypt = D6.ofb.prototype.encrypt;
  D6.ctr = function (A) {
    A = A || {};
    this.name = "CTR";
    this.cipher = A.cipher;
    this.blockSize = A.blockSize || 16;
    this._ints = this.blockSize / 4;
    this._inBlock = null;
    this._outBlock = new Array(this._ints);
    this._partialOutput = oW.util.createBuffer();
    this._partialBytes = 0;
  };
  D6.ctr.prototype.start = function (A) {
    if (!("iv" in A)) {
      throw new Error("Invalid IV parameter.");
    }
    this._iv = yb1(A.iv, this.blockSize);
    this._inBlock = this._iv.slice(0);
    this._partialBytes = 0;
  };
  D6.ctr.prototype.encrypt = function (A, B, Q) {
    var Z = A.length();
    if (Z === 0) {
      return true;
    }
    this.cipher.encrypt(this._inBlock, this._outBlock);
    if (this._partialBytes === 0 && Z >= this.blockSize) {
      for (var G = 0; G < this._ints; ++G) {
        B.putInt32(A.getInt32() ^ this._outBlock[G]);
      }
    } else {
      var Y = (this.blockSize - Z) % this.blockSize;
      if (Y > 0) {
        Y = this.blockSize - Y;
      }
      this._partialOutput.clear();
      for (var G = 0; G < this._ints; ++G) {
        this._partialOutput.putInt32(A.getInt32() ^ this._outBlock[G]);
      }
      if (Y > 0) {
        A.read -= this.blockSize;
      }
      if (this._partialBytes > 0) {
        this._partialOutput.getBytes(this._partialBytes);
      }
      if (Y > 0 && !Q) {
        B.putBytes(this._partialOutput.getBytes(Y - this._partialBytes));
        this._partialBytes = Y;
        return true;
      }
      B.putBytes(this._partialOutput.getBytes(Z - this._partialBytes));
      this._partialBytes = 0;
    }
    kb1(this._inBlock);
  };
  D6.ctr.prototype.decrypt = D6.ctr.prototype.encrypt;
  D6.gcm = function (A) {
    A = A || {};
    this.name = "GCM";
    this.cipher = A.cipher;
    this.blockSize = A.blockSize || 16;
    this._ints = this.blockSize / 4;
    this._inBlock = new Array(this._ints);
    this._outBlock = new Array(this._ints);
    this._partialOutput = oW.util.createBuffer();
    this._partialBytes = 0;
    this._R = 3774873600;
  };
  D6.gcm.prototype.start = function (A) {
    if (!("iv" in A)) {
      throw new Error("Invalid IV parameter.");
    }
    var B = oW.util.createBuffer(A.iv);
    this._cipherLength = 0;
    var Q;
    if ("additionalData" in A) {
      Q = oW.util.createBuffer(A.additionalData);
    } else {
      Q = oW.util.createBuffer();
    }
    if ("tagLength" in A) {
      this._tagLength = A.tagLength;
    } else {
      this._tagLength = 128;
    }
    this._tag = null;
    if (A.decrypt) {
      this._tag = oW.util.createBuffer(A.tag).getBytes();
      if (this._tag.length !== this._tagLength / 8) {
        throw new Error("Authentication tag does not match tag length.");
      }
    }
    this._hashBlock = new Array(this._ints);
    this.tag = null;
    this._hashSubkey = new Array(this._ints);
    this.cipher.encrypt([0, 0, 0, 0], this._hashSubkey);
    this.componentBits = 4;
    this._m = this.generateHashTable(this._hashSubkey, this.componentBits);
    var Z = B.length();
    if (Z === 12) {
      this._j0 = [B.getInt32(), B.getInt32(), B.getInt32(), 1];
    } else {
      this._j0 = [0, 0, 0, 0];
      while (B.length() > 0) {
        this._j0 = this.ghash(this._hashSubkey, this._j0, [B.getInt32(), B.getInt32(), B.getInt32(), B.getInt32()]);
      }
      this._j0 = this.ghash(this._hashSubkey, this._j0, [0, 0].concat(UL0(Z * 8)));
    }
    this._inBlock = this._j0.slice(0);
    kb1(this._inBlock);
    this._partialBytes = 0;
    Q = oW.util.createBuffer(Q);
    this._aDataLength = UL0(Q.length() * 8);
    var G = Q.length() % this.blockSize;
    if (G) {
      Q.fillWithByte(0, this.blockSize - G);
    }
    this._s = [0, 0, 0, 0];
    while (Q.length() > 0) {
      this._s = this.ghash(this._hashSubkey, this._s, [Q.getInt32(), Q.getInt32(), Q.getInt32(), Q.getInt32()]);
    }
  };
  D6.gcm.prototype.encrypt = function (A, B, Q) {
    var Z = A.length();
    if (Z === 0) {
      return true;
    }
    this.cipher.encrypt(this._inBlock, this._outBlock);
    if (this._partialBytes === 0 && Z >= this.blockSize) {
      for (var G = 0; G < this._ints; ++G) {
        B.putInt32(this._outBlock[G] ^= A.getInt32());
      }
      this._cipherLength += this.blockSize;
    } else {
      var Y = (this.blockSize - Z) % this.blockSize;
      if (Y > 0) {
        Y = this.blockSize - Y;
      }
      this._partialOutput.clear();
      for (var G = 0; G < this._ints; ++G) {
        this._partialOutput.putInt32(A.getInt32() ^ this._outBlock[G]);
      }
      if (Y <= 0 || Q) {
        if (Q) {
          var I = Z % this.blockSize;
          this._cipherLength += I;
          this._partialOutput.truncate(this.blockSize - I);
        } else {
          this._cipherLength += this.blockSize;
        }
        for (var G = 0; G < this._ints; ++G) {
          this._outBlock[G] = this._partialOutput.getInt32();
        }
        this._partialOutput.read -= this.blockSize;
      }
      if (this._partialBytes > 0) {
        this._partialOutput.getBytes(this._partialBytes);
      }
      if (Y > 0 && !Q) {
        A.read -= this.blockSize;
        B.putBytes(this._partialOutput.getBytes(Y - this._partialBytes));
        this._partialBytes = Y;
        return true;
      }
      B.putBytes(this._partialOutput.getBytes(Z - this._partialBytes));
      this._partialBytes = 0;
    }
    this._s = this.ghash(this._hashSubkey, this._s, this._outBlock);
    kb1(this._inBlock);
  };
  D6.gcm.prototype.decrypt = function (A, B, Q) {
    var Z = A.length();
    if (Z < this.blockSize && (!Q || !(Z > 0))) {
      return true;
    }
    this.cipher.encrypt(this._inBlock, this._outBlock);
    kb1(this._inBlock);
    this._hashBlock[0] = A.getInt32();
    this._hashBlock[1] = A.getInt32();
    this._hashBlock[2] = A.getInt32();
    this._hashBlock[3] = A.getInt32();
    this._s = this.ghash(this._hashSubkey, this._s, this._hashBlock);
    for (var G = 0; G < this._ints; ++G) {
      B.putInt32(this._outBlock[G] ^ this._hashBlock[G]);
    }
    if (Z < this.blockSize) {
      this._cipherLength += Z % this.blockSize;
    } else {
      this._cipherLength += this.blockSize;
    }
  };
  D6.gcm.prototype.afterFinish = function (A, B) {
    var Q = true;
    if (B.decrypt && B.overflow) {
      A.truncate(this.blockSize - B.overflow);
    }
    this.tag = oW.util.createBuffer();
    var Z = this._aDataLength.concat(UL0(this._cipherLength * 8));
    this._s = this.ghash(this._hashSubkey, this._s, Z);
    var G = [];
    this.cipher.encrypt(this._j0, G);
    for (var Y = 0; Y < this._ints; ++Y) {
      this.tag.putInt32(this._s[Y] ^ G[Y]);
    }
    this.tag.truncate(this.tag.length() % (this._tagLength / 8));
    if (B.decrypt && this.tag.bytes() !== this._tag) {
      Q = false;
    }
    return Q;
  };
  D6.gcm.prototype.multiply = function (A, B) {
    var Q = [0, 0, 0, 0];
    var Z = B.slice(0);
    for (var G = 0; G < 128; ++G) {
      var Y = A[G / 32 | 0] & 1 << 31 - G % 32;
      if (Y) {
        Q[0] ^= Z[0];
        Q[1] ^= Z[1];
        Q[2] ^= Z[2];
        Q[3] ^= Z[3];
      }
      this.pow(Z, Z);
    }
    return Q;
  };
  D6.gcm.prototype.pow = function (A, B) {
    var Q = A[3] & 1;
    for (var Z = 3; Z > 0; --Z) {
      B[Z] = A[Z] >>> 1 | (A[Z - 1] & 1) << 31;
    }
    B[0] = A[0] >>> 1;
    if (Q) {
      B[0] ^= this._R;
    }
  };
  D6.gcm.prototype.tableMultiply = function (A) {
    var B = [0, 0, 0, 0];
    for (var Q = 0; Q < 32; ++Q) {
      var Z = Q / 8 | 0;
      var G = A[Z] >>> (7 - Q % 8) * 4 & 15;
      var Y = this._m[Q][G];
      B[0] ^= Y[0];
      B[1] ^= Y[1];
      B[2] ^= Y[2];
      B[3] ^= Y[3];
    }
    return B;
  };
  D6.gcm.prototype.ghash = function (A, B, Q) {
    B[0] ^= Q[0];
    B[1] ^= Q[1];
    B[2] ^= Q[2];
    B[3] ^= Q[3];
    return this.tableMultiply(B);
  };
  D6.gcm.prototype.generateHashTable = function (A, B) {
    var Q = 8 / B;
    var Z = Q * 4;
    var G = Q * 16;
    var Y = new Array(G);
    for (var I = 0; I < G; ++I) {
      var W = [0, 0, 0, 0];
      var J = I / Z | 0;
      var X = (Z - 1 - I % Z) * B;
      W[J] = 1 << B - 1 << X;
      Y[I] = this.generateSubHashTable(this.multiply(W, A), B);
    }
    return Y;
  };
  D6.gcm.prototype.generateSubHashTable = function (A, B) {
    var Q = 1 << B;
    var Z = Q >>> 1;
    var G = new Array(Q);
    G[Z] = A.slice(0);
    var Y = Z >>> 1;
    while (Y > 0) {
      this.pow(G[Y * 2], G[Y] = []);
      Y >>= 1;
    }
    Y = 2;
    while (Y < Z) {
      for (var I = 1; I < Y; ++I) {
        var W = G[Y];
        var J = G[I];
        G[Y + I] = [W[0] ^ J[0], W[1] ^ J[1], W[2] ^ J[2], W[3] ^ J[3]];
      }
      Y *= 2;
    }
    G[0] = [0, 0, 0, 0];
    for (Y = Z + 1; Y < Q; ++Y) {
      var X = G[Y ^ Z];
      G[Y] = [A[0] ^ X[0], A[1] ^ X[1], A[2] ^ X[2], A[3] ^ X[3]];
    }
    return G;
  };
  function yb1(A, B) {
    if (typeof A === "string") {
      A = oW.util.createBuffer(A);
    }
    if (oW.util.isArray(A) && A.length > 4) {
      var Q = A;
      A = oW.util.createBuffer();
      for (var Z = 0; Z < Q.length; ++Z) {
        A.putByte(Q[Z]);
      }
    }
    if (A.length() < B) {
      throw new Error("Invalid IV length; got " + A.length() + " bytes and expected " + B + " bytes.");
    }
    if (!oW.util.isArray(A)) {
      var G = [];
      var Y = B / 4;
      for (var Z = 0; Z < Y; ++Z) {
        G.push(A.getInt32());
      }
      A = G;
    }
    return A;
  }
  function kb1(A) {
    A[A.length - 1] = A[A.length - 1] + 1 & 4294967295;
  }
  function UL0(A) {
    return [A / 4294967296 | 0, A & 4294967295];
  }
}