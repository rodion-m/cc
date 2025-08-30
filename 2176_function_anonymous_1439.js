Kk2 => {
  Object.defineProperty(Kk2, "__esModule", {
    value: true
  });
  Kk2.RawSha256 = undefined;
  var RU = EJ0();
  var W96 = function () {
    function A() {
      this.state = Int32Array.from(RU.INIT);
      this.temp = new Int32Array(64);
      this.buffer = new Uint8Array(64);
      this.bufferLength = 0;
      this.bytesHashed = 0;
      this.finished = false;
    }
    A.prototype.update = function (B) {
      if (this.finished) {
        throw new Error("Attempted to update an already finished hash.");
      }
      var Q = 0;
      var Z = B.byteLength;
      this.bytesHashed += Z;
      if (this.bytesHashed * 8 > RU.MAX_HASHABLE_LENGTH) {
        throw new Error("Cannot hash more than 2^53 - 1 bits");
      }
      while (Z > 0) {
        this.buffer[this.bufferLength++] = B[Q++];
        Z--;
        if (this.bufferLength === RU.BLOCK_SIZE) {
          this.hashBuffer();
          this.bufferLength = 0;
        }
      }
    };
    A.prototype.digest = function () {
      if (!this.finished) {
        var B = this.bytesHashed * 8;
        var Q = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength);
        var Z = this.bufferLength;
        Q.setUint8(this.bufferLength++, 128);
        if (Z % RU.BLOCK_SIZE >= RU.BLOCK_SIZE - 8) {
          for (var G = this.bufferLength; G < RU.BLOCK_SIZE; G++) {
            Q.setUint8(G, 0);
          }
          this.hashBuffer();
          this.bufferLength = 0;
        }
        for (var G = this.bufferLength; G < RU.BLOCK_SIZE - 8; G++) {
          Q.setUint8(G, 0);
        }
        Q.setUint32(RU.BLOCK_SIZE - 8, Math.floor(B / 4294967296), true);
        Q.setUint32(RU.BLOCK_SIZE - 4, B);
        this.hashBuffer();
        this.finished = true;
      }
      var Y = new Uint8Array(RU.DIGEST_LENGTH);
      for (var G = 0; G < 8; G++) {
        Y[G * 4] = this.state[G] >>> 24 & 255;
        Y[G * 4 + 1] = this.state[G] >>> 16 & 255;
        Y[G * 4 + 2] = this.state[G] >>> 8 & 255;
        Y[G * 4 + 3] = this.state[G] >>> 0 & 255;
      }
      return Y;
    };
    A.prototype.hashBuffer = function () {
      var B = this;
      var Q = B.buffer;
      var Z = B.state;
      var G = Z[0];
      var Y = Z[1];
      var I = Z[2];
      var W = Z[3];
      var J = Z[4];
      var X = Z[5];
      var F = Z[6];
      var V = Z[7];
      for (var K = 0; K < RU.BLOCK_SIZE; K++) {
        if (K < 16) {
          this.temp[K] = (Q[K * 4] & 255) << 24 | (Q[K * 4 + 1] & 255) << 16 | (Q[K * 4 + 2] & 255) << 8 | Q[K * 4 + 3] & 255;
        } else {
          var H = this.temp[K - 2];
          var z = (H >>> 17 | H << 15) ^ (H >>> 19 | H << 13) ^ H >>> 10;
          H = this.temp[K - 15];
          var D = (H >>> 7 | H << 25) ^ (H >>> 18 | H << 14) ^ H >>> 3;
          this.temp[K] = (z + this.temp[K - 7] | 0) + (D + this.temp[K - 16] | 0);
        }
        var C = (((J >>> 6 | J << 26) ^ (J >>> 11 | J << 21) ^ (J >>> 25 | J << 7)) + (J & X ^ ~J & F) | 0) + (V + (RU.KEY[K] + this.temp[K] | 0) | 0) | 0;
        var w = ((G >>> 2 | G << 30) ^ (G >>> 13 | G << 19) ^ (G >>> 22 | G << 10)) + (G & Y ^ G & I ^ Y & I) | 0;
        V = F;
        F = X;
        X = J;
        J = W + C | 0;
        W = I;
        I = Y;
        Y = G;
        G = C + w | 0;
      }
      Z[0] += G;
      Z[1] += Y;
      Z[2] += I;
      Z[3] += W;
      Z[4] += J;
      Z[5] += X;
      Z[6] += F;
      Z[7] += V;
    };
    return A;
  }();
  Kk2.RawSha256 = W96;
}