(h$8, mtA) => {
  var {
    kClients: Wg
  } = VZ();
  var mZ4 = ta();
  var {
    kAgent: I40,
    kMockAgentSet: Ow1,
    kMockAgentGet: htA,
    kDispatches: W40,
    kIsMockActive: Rw1,
    kNetConnect: Jg,
    kGetNetConnect: dZ4,
    kOptions: Tw1,
    kFactory: Pw1
  } = Ys();
  var cZ4 = Z40();
  var lZ4 = Y40();
  var {
    matchValue: pZ4,
    buildMockOptions: iZ4
  } = L61();
  var {
    InvalidArgumentError: gtA,
    UndiciError: nZ4
  } = E8();
  var aZ4 = l41();
  var sZ4 = vtA();
  var rZ4 = ftA();
  class utA extends aZ4 {
    constructor(A) {
      super(A);
      this[Jg] = true;
      this[Rw1] = true;
      if (A?.agent && typeof A.agent.dispatch !== "function") {
        throw new gtA("Argument opts.agent must implement Agent");
      }
      let B = A?.agent ? A.agent : new mZ4(A);
      this[I40] = B;
      this[Wg] = B[Wg];
      this[Tw1] = iZ4(A);
    }
    get(A) {
      let B = this[htA](A);
      if (!B) {
        B = this[Pw1](A);
        this[Ow1](A, B);
      }
      return B;
    }
    dispatch(A, B) {
      this.get(A.origin);
      return this[I40].dispatch(A, B);
    }
    async close() {
      await this[I40].close();
      this[Wg].clear();
    }
    deactivate() {
      this[Rw1] = false;
    }
    activate() {
      this[Rw1] = true;
    }
    enableNetConnect(A) {
      if (typeof A === "string" || typeof A === "function" || A instanceof RegExp) {
        if (Array.isArray(this[Jg])) {
          this[Jg].push(A);
        } else {
          this[Jg] = [A];
        }
      } else if (typeof A === "undefined") {
        this[Jg] = true;
      } else {
        throw new gtA("Unsupported matcher. Must be one of String|Function|RegExp.");
      }
    }
    disableNetConnect() {
      this[Jg] = false;
    }
    get isMockActive() {
      return this[Rw1];
    }
    [Ow1](A, B) {
      this[Wg].set(A, B);
    }
    [Pw1](A) {
      let B = Object.assign({
        agent: this
      }, this[Tw1]);
      if (this[Tw1] && this[Tw1].connections === 1) {
        return new cZ4(A, B);
      } else {
        return new lZ4(A, B);
      }
    }
    [htA](A) {
      let B = this[Wg].get(A);
      if (B) {
        return B;
      }
      if (typeof A !== "string") {
        let Q = this[Pw1]("http://localhost:9999");
        this[Ow1](A, Q);
        return Q;
      }
      for (let [Q, Z] of Array.from(this[Wg])) {
        if (Z && typeof Q !== "string" && pZ4(Q, A)) {
          let G = this[Pw1](A);
          this[Ow1](A, G);
          G[W40] = Z[W40];
          return G;
        }
      }
    }
    [dZ4]() {
      return this[Jg];
    }
    pendingInterceptors() {
      let A = this[Wg];
      return Array.from(A.entries()).flatMap(([B, Q]) => Q[W40].map(Z => ({
        ...Z,
        origin: B
      }))).filter(({
        pending: B
      }) => B);
    }
    assertNoPendingInterceptors({
      pendingInterceptorsFormatter: A = new rZ4()
    } = {}) {
      let B = this.pendingInterceptors();
      if (B.length === 0) {
        return;
      }
      let Q = new sZ4("interceptor", "interceptors").pluralize(B.length);
      throw new nZ4(`
${Q.count} ${Q.noun} ${Q.is} pending:

${A.format(B)}
`.trim());
    }
  }
  mtA.exports = utA;
}