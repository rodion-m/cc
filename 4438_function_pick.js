pick(A) {
    let B = {};
    for (let Q of J6.objectKeys(A)) {
      if (A[Q] && this.shape[Q]) {
        B[Q] = this.shape[Q];
      }
    }
    return new mZ({
      ...this._def,
      shape: () => B
    });
  }