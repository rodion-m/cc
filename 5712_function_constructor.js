constructor() {
    OU.add(this);
    this.messages = [];
    this.receivedMessages = [];
    a_.set(this, undefined);
    this.controller = new AbortController();
    c71.set(this, undefined);
    ST1.set(this, () => {});
    l71.set(this, () => {});
    p71.set(this, undefined);
    jT1.set(this, () => {});
    i71.set(this, () => {});
    DP.set(this, {});
    n71.set(this, false);
    yT1.set(this, false);
    kT1.set(this, false);
    Qt.set(this, false);
    _T1.set(this, undefined);
    xT1.set(this, undefined);
    XJ0.set(this, A => {
      eQ(this, yT1, true, "f");
      if (VP(A)) {
        A = new mI();
      }
      if (A instanceof mI) {
        eQ(this, kT1, true, "f");
        return this._emit("abort", A);
      }
      if (A instanceof LQ) {
        return this._emit("error", A);
      }
      if (A instanceof Error) {
        let B = new LQ(A.message);
        B.cause = A;
        return this._emit("error", B);
      }
      return this._emit("error", new LQ(String(A)));
    });
    eQ(this, c71, new Promise((A, B) => {
      eQ(this, ST1, A, "f");
      eQ(this, l71, B, "f");
    }), "f");
    eQ(this, p71, new Promise((A, B) => {
      eQ(this, jT1, A, "f");
      eQ(this, i71, B, "f");
    }), "f");
    kA(this, c71, "f").catch(() => {});
    kA(this, p71, "f").catch(() => {});
  }