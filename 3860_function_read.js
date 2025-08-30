read(A) {
    if (this[aG]) {
      return null;
    }
    this[Iz] = false;
    if (this[LW] === 0 || A === 0 || A && A > this[LW]) {
      this[RR]();
      return null;
    }
    if (this[mX]) {
      A = null;
    }
    if (this[NW].length > 1 && !this[mX]) {
      this[NW] = [this[C$] ? this[NW].join("") : Buffer.concat(this[NW], this[LW])];
    }
    let B = this[Q8A](A || null, this[NW][0]);
    this[RR]();
    return B;
  }