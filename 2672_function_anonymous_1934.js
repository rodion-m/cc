vUB => {
  Object.defineProperty(vUB, "__esModule", {
    value: true
  });
  vUB.createHttpExporterTransport = undefined;
  class xUB {
    _parameters;
    _utils = null;
    constructor(A) {
      this._parameters = A;
    }
    async send(A, B) {
      let {
        agent: Q,
        send: Z
      } = this._loadUtils();
      return new Promise(G => {
        Z(this._parameters, Q, A, Y => {
          G(Y);
        }, B);
      });
    }
    shutdown() {}
    _loadUtils() {
      let A = this._utils;
      if (A === null) {
        let {
          sendWithHttp: B,
          createHttpAgent: Q
        } = _UB();
        A = this._utils = {
          agent: Q(this._parameters.url, this._parameters.agentOptions),
          send: B
        };
      }
      return A;
    }
  }
  function NQ5(A) {
    return new xUB(A);
  }
  vUB.createHttpExporterTransport = NQ5;
}