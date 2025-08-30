_run(A) {
    A().then(() => {
      this._emitFinal();
      this._emit("end");
    }, kA(this, TT1, "f"));
  }