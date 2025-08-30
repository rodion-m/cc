getWatched() {
    let A = {};
    this._watched.forEach((B, Q) => {
      let G = (this.options.cwd ? X6.relative(this.options.cwd, Q) : Q) || tFA;
      A[G] = B.getChildren().sort();
    });
    return A;
  }