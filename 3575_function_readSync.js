readSync(A, B) {
    let Q = undefined;
    try {
      Q = O9.openSync(A, "r");
      let Z = Buffer.alloc(B.length);
      let G = O9.readSync(Q, Z, 0, B.length, 0);
      return {
        buffer: Z,
        bytesRead: G
      };
    } finally {
      if (Q) {
        O9.closeSync(Q);
      }
    }
  }