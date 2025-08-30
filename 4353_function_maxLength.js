get maxLength() {
    let A = null;
    for (let B of this._def.checks) {
      if (B.kind === "max") {
        if (A === null || B.value < A) {
          A = B.value;
        }
      }
    }
    return A;
  }