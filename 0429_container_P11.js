class P11 extends KY1 {
    async compressMessage(A) {
      return A;
    }
    async writeMessage(A, B) {
      let Q = Buffer.allocUnsafe(A.length + 5);
      Q.writeUInt8(0, 0);
      Q.writeUInt32BE(A.length, 1);
      A.copy(Q, 5);
      return Q;
    }
    decompressMessage(A) {
      return Promise.reject(new Error("Received compressed message but \"grpc-encoding\" header was identity"));
    }
  }