required(A) {
    let B = {};
    for (let Q of J6.objectKeys(this.shape)) {
      if (A && !A[Q]) {
        B[Q] = this.shape[Q];
      } else {
        let G = this.shape[Q];
        while (G instanceof Wz) {
          G = G._def.innerType;
        }
        B[Q] = G;
      }
    }
    return new mZ({
      ...this._def,
      shape: () => B
    });
  }