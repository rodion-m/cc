uUB => {
  Object.defineProperty(uUB, "__esModule", {
    value: true
  });
  uUB.createRetryingTransport = undefined;
  var LQ5 = 5;
  var MQ5 = 1000;
  var OQ5 = 5000;
  var RQ5 = 1.5;
  var hUB = 0.2;
  function TQ5() {
    return Math.random() * (hUB * 2) - hUB;
  }
  class gUB {
    _transport;
    constructor(A) {
      this._transport = A;
    }
    retry(A, B, Q) {
      return new Promise((Z, G) => {
        setTimeout(() => {
          this._transport.send(A, B).then(Z, G);
        }, Q);
      });
    }
    async send(A, B) {
      let Q = Date.now() + B;
      let Z = await this._transport.send(A, B);
      let G = LQ5;
      let Y = MQ5;
      while (Z.status === "retryable" && G > 0) {
        G--;
        let I = Math.max(Math.min(Y, OQ5) + TQ5(), 0);
        Y = Y * RQ5;
        let W = Z.retryInMillis ?? I;
        let J = Q - Date.now();
        if (W > J) {
          return Z;
        }
        Z = await this.retry(A, J, W);
      }
      return Z;
    }
    shutdown() {
      return this._transport.shutdown();
    }
  }
  function PQ5(A) {
    return new gUB(A.transport);
  }
  uUB.createRetryingTransport = PQ5;
}