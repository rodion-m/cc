unpipe(A) {
    let B = this[dF].find(Q => Q.dest === A);
    if (B) {
      if (this[dF].length === 1) {
        if (this[qW] && this[sf] === 0) {
          this[qW] = false;
        }
        this[dF] = [];
      } else {
        this[dF].splice(this[dF].indexOf(B), 1);
      }
      B.unpipe();
    }
  }