get minDate() {
    let A = null;
    for (let B of this._def.checks) {
      if (B.kind === "min") {
        if (A === null || B.value > A) {
          A = B.value;
        }
      }
    }
    if (A != null) {
      return new Date(A);
    } else {
      return null;
    }
  }