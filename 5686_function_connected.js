_connected(A) {
    if (this.ended) {
      return;
    }
    eQ(this, OT1, A, "f");
    eQ(this, RT1, A?.headers.get("request-id"), "f");
    kA(this, qT1, "f").call(this, A);
    this._emit("connect");
  }