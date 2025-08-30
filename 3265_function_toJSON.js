toJSON(A) {
    let B = Object.create(null);
    P0.forEach(this, (Q, Z) => {
      if (Q != null && Q !== false) {
        B[Z] = A && P0.isArray(Q) ? Q.join(", ") : Q;
      }
    });
    return B;
  }