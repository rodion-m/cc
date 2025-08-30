get isFinite() {
    let A = null;
    let B = null;
    for (let Q of this._def.checks) {
      if (Q.kind === "finite" || Q.kind === "int" || Q.kind === "multipleOf") {
        return true;
      } else if (Q.kind === "min") {
        if (B === null || Q.value > B) {
          B = Q.value;
        }
      } else if (Q.kind === "max") {
        if (A === null || Q.value < A) {
          A = Q.value;
        }
      }
    }
    return Number.isFinite(B) && Number.isFinite(A);
  }