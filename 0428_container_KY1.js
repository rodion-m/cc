class KY1 {
    async writeMessage(A, B) {
      let Q = A;
      if (B) {
        Q = await this.compressMessage(Q);
      }
      let Z = Buffer.allocUnsafe(Q.length + 5);
      Z.writeUInt8(B ? 1 : 0, 0);
      Z.writeUInt32BE(Q.length, 1);
      Q.copy(Z, 5);
      return Z;
    }
    async readMessage(A) {
      let B = A.readUInt8(0) === 1;
      let Q = A.slice(5);
      if (B) {
        Q = await this.decompressMessage(Q);
      }
      return Q;
    }
  }