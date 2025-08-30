isDirEmptySync(A) {
    return this.readdirSync(A).length === 0;
  }