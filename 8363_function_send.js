send(A) {
    return new Promise(B => {
      let Q = Wk1(A);
      if (this._stdout.write(Q)) {
        B();
      } else {
        this._stdout.once("drain", B);
      }
    });
  }