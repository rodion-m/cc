constructor() {
    MU.add(this);
    this.messages = [];
    this.receivedMessages = [];
    i_.set(this, undefined);
    this.controller = new AbortController();
    f71.set(this, undefined);
    qT1.set(this, () => {});
    h71.set(this, () => {});
    g71.set(this, undefined);
    NT1.set(this, () => {});
    u71.set(this, () => {});
    zP.set(this, {});
    m71.set(this, false);
    LT1.set(this, false);
    MT1.set(this, false);
    At.set(this, false);
    OT1.set(this, undefined);
    RT1.set(this, undefined);
    TT1.set(this, A => {
      eQ(this, LT1, true, "f");
      if (VP(A)) {
        A = new mI();
      }
      if (A instanceof mI) {
        eQ(this, MT1, true, "f");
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
    eQ(this, f71, new Promise((A, B) => {
      eQ(this, qT1, A, "f");
      eQ(this, h71, B, "f");
    }), "f");
    eQ(this, g71, new Promise((A, B) => {
      eQ(this, NT1, A, "f");
      eQ(this, u71, B, "f");
    }), "f");
    kA(this, f71, "f").catch(() => {});
    kA(this, g71, "f").catch(() => {});
  }