getAllCheckpoints(A) {
    let B = new Map();
    let Q = A[A.length - 1]?.sessionId;
    if (Q) {
      let Z = this.checkpoints.get(Q)?.values() || [];
      for (let G of Z) {
        let Y = G.id ?? G.commit;
        if (Y) {
          B.set(Y, G);
        }
      }
    }
    return Array.from(B.values());
  }