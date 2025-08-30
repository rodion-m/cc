fieldIdForName(B) {
    let Q = this.fields.indexOf(B);
    if (Q !== -1) {
      return Q;
    } else {
      return null;
    }
  }