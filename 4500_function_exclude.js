exclude(A, B = this._def) {
    return jy.create(this.options.filter(Q => !A.includes(Q)), {
      ...this._def,
      ...B
    });
  }