writeFileSync(A, B, Q) {
    if (!Q.flush) {
      O9.writeFileSync(A, B, {
        encoding: Q.encoding
      });
      return;
    }
    let Z;
    try {
      Z = O9.openSync(A, "w");
      O9.writeFileSync(Z, B, {
        encoding: Q.encoding
      });
      O9.fsyncSync(Z);
    } finally {
      if (Z) {
        O9.closeSync(Z);
      }
    }
  }