partial(A) {
    let B = {};
    for (let Q of J6.objectKeys(this.shape)) {
      let Z = this.shape[Q];
      if (A && !A[Q]) {
        B[Q] = Z;
      } else {
        B[Q] = Z.optional();
      }
    }
    return new mZ({
      ...this._def,
      shape: () => B
    });
  }