[Q8A](A, B) {
    if (this[mX]) {
      this[_H1]();
    } else {
      let Q = B;
      if (A === Q.length || A === null) {
        this[_H1]();
      } else if (typeof Q === "string") {
        this[NW][0] = Q.slice(A);
        B = Q.slice(0, A);
        this[LW] -= A;
      } else {
        this[NW][0] = Q.subarray(A);
        B = Q.subarray(0, A);
        this[LW] -= A;
      }
    }
    this.emit("data", B);
    if (!this[NW].length && !this[OR]) {
      this.emit("drain");
    }
    return B;
  }