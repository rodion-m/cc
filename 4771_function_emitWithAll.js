emitWithAll(A, B) {
    this.emit(A, ...B);
    if (A !== j3.ERROR) {
      this.emit(j3.ALL, A, ...B);
    }
  }