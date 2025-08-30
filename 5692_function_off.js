off(A, B) {
    let Q = kA(this, zP, "f")[A];
    if (!Q) {
      return this;
    }
    let Z = Q.findIndex(G => G.listener === B);
    if (Z >= 0) {
      Q.splice(Z, 1);
    }
    return this;
  }