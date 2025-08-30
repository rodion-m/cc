gk2 => {
  Object.defineProperty(gk2, "__esModule", {
    value: true
  });
  gk2.Sha256 = undefined;
  var hk2 = UJ0();
  var gT1 = EJ0();
  var hT1 = zk2();
  var wJ0 = fk2();
  var P96 = function () {
    function A(B) {
      this.secret = B;
      this.hash = new hT1.RawSha256();
      this.reset();
    }
    A.prototype.update = function (B) {
      if (wJ0.isEmptyData(B) || this.error) {
        return;
      }
      try {
        this.hash.update(wJ0.convertToBuffer(B));
      } catch (Q) {
        this.error = Q;
      }
    };
    A.prototype.digestSync = function () {
      if (this.error) {
        throw this.error;
      }
      if (this.outer) {
        if (!this.outer.finished) {
          this.outer.update(this.hash.digest());
        }
        return this.outer.digest();
      }
      return this.hash.digest();
    };
    A.prototype.digest = function () {
      return hk2.__awaiter(this, undefined, undefined, function () {
        return hk2.__generator(this, function (B) {
          return [2, this.digestSync()];
        });
      });
    };
    A.prototype.reset = function () {
      this.hash = new hT1.RawSha256();
      if (this.secret) {
        this.outer = new hT1.RawSha256();
        var B = S96(this.secret);
        var Q = new Uint8Array(gT1.BLOCK_SIZE);
        Q.set(B);
        for (var Z = 0; Z < gT1.BLOCK_SIZE; Z++) {
          B[Z] ^= 54;
          Q[Z] ^= 92;
        }
        this.hash.update(B);
        this.outer.update(Q);
        for (var Z = 0; Z < B.byteLength; Z++) {
          B[Z] = 0;
        }
      }
    };
    return A;
  }();
  gk2.Sha256 = P96;
  function S96(A) {
    var B = wJ0.convertToBuffer(A);
    if (B.byteLength > gT1.BLOCK_SIZE) {
      var Q = new hT1.RawSha256();
      Q.update(B);
      B = Q.digest();
    }
    var Z = new Uint8Array(gT1.BLOCK_SIZE);
    Z.set(B);
    return Z;
  }
}