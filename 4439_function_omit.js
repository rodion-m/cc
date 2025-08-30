omit(A) {
    let B = {};
    for (let Q of J6.objectKeys(this.shape)) {
      if (!A[Q]) {
        B[Q] = this.shape[Q];
      }
    }
    return new mZ({
      ...this._def,
      shape: () => B
    });
  }