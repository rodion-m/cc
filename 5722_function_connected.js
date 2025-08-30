_connected(A) {
    if (this.ended) {
      return;
    }
    eQ(this, _T1, A, "f");
    eQ(this, xT1, A?.headers.get("request-id"), "f");
    kA(this, ST1, "f").call(this, A);
    this._emit("connect");
  }