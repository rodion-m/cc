parseNegate() {
    if (this.nonegate) {
      return;
    }
    let A = this.pattern;
    let B = false;
    let Q = 0;
    for (let Z = 0; Z < A.length && A.charAt(Z) === "!"; Z++) {
      B = !B;
      Q++;
    }
    if (Q) {
      this.pattern = A.slice(Q);
    }
    this.negate = B;
  }