toString() {
    return Object.entries(this.toJSON()).map(([A, B]) => A + ": " + B).join(`
`);
  }