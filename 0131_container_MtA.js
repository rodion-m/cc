class MtA extends MZ4 {
    constructor(A, B) {
      super(A, B);
      if (!B || !B.agent || typeof B.agent.dispatch !== "function") {
        throw new PZ4("Argument opts.agent must implement Agent");
      }
      this[$tA] = B.agent;
      this[NtA] = A;
      this[EtA] = [];
      this[Q40] = 1;
      this[RZ4] = this.dispatch;
      this[qtA] = this.close.bind(this);
      this.dispatch = OZ4.call(this);
      this.close = this[wtA];
    }
    get [LtA.kConnected]() {
      return this[Q40];
    }
    intercept(A) {
      return new TZ4(A, this[EtA]);
    }
    async [wtA]() {
      await LZ4(this[qtA])();
      this[Q40] = 0;
      this[$tA][LtA.kClients].delete(this[NtA]);
    }
  }