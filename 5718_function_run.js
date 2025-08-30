_run(A) {
    A().then(() => {
      this._emitFinal();
      this._emit("end");
    }, kA(this, XJ0, "f"));
  }