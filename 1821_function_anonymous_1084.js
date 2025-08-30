(v$8, _tA) => {
  var {
    promisify: SZ4
  } = X1("node:util");
  var jZ4 = oa();
  var {
    buildMockDispatch: yZ4
  } = L61();
  var {
    kDispatches: RtA,
    kMockAgent: TtA,
    kClose: PtA,
    kOriginalClose: StA,
    kOrigin: jtA,
    kOriginalDispatch: kZ4,
    kConnected: G40
  } = Ys();
  var {
    MockInterceptor: _Z4
  } = B40();
  var ytA = VZ();
  var {
    InvalidArgumentError: xZ4
  } = E8();
  class ktA extends jZ4 {
    constructor(A, B) {
      super(A, B);
      if (!B || !B.agent || typeof B.agent.dispatch !== "function") {
        throw new xZ4("Argument opts.agent must implement Agent");
      }
      this[TtA] = B.agent;
      this[jtA] = A;
      this[RtA] = [];
      this[G40] = 1;
      this[kZ4] = this.dispatch;
      this[StA] = this.close.bind(this);
      this.dispatch = yZ4.call(this);
      this.close = this[PtA];
    }
    get [ytA.kConnected]() {
      return this[G40];
    }
    intercept(A) {
      return new _Z4(A, this[RtA]);
    }
    async [PtA]() {
      await SZ4(this[StA])();
      this[G40] = 0;
      this[TtA][ytA.kClients].delete(this[jtA]);
    }
  }
  _tA.exports = ktA;
}