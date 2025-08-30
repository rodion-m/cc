convertAttributes(A) {
    let B = {};
    if (A) {
      for (let [Q, Z] of Object.entries(A)) {
        if (Z !== undefined && Z !== null) {
          B[Q] = String(Z);
        }
      }
    }
    return B;
  }