clear(A) {
    let B = Object.keys(this);
    let Q = B.length;
    let Z = false;
    while (Q--) {
      let G = B[Q];
      if (!A || Tm1(this, this[G], G, A, true)) {
        delete this[G];
        Z = true;
      }
    }
    return Z;
  }