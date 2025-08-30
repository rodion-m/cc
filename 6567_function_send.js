send(A) {
    return new Promise(B => {
      if (!this._process?.stdin) {
        throw new Error("Not connected");
      }
      let Z = Wk1(A);
      if (this._process.stdin.write(Z)) {
        B();
      } else {
        this._process.stdin.once("drain", B);
      }
    });
  }