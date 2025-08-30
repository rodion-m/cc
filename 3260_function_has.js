has(A, B) {
    A = W21(A);
    if (A) {
      let Q = P0.findKey(this, A);
      return !!Q && this[Q] !== undefined && (!B || !!Tm1(this, this[Q], Q, B));
    }
    return false;
  }