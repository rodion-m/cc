get Values() {
    let A = {};
    for (let B of this._def.values) {
      A[B] = B;
    }
    return A;
  }