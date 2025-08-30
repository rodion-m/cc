Bd0 => {
  Object.defineProperty(Bd0, "__esModule", {
    value: true
  });
  var dzQ = EA();
  var czQ = eD();
  class Ad0 {
    constructor(A, B) {
      this._client = A;
      this.flushTimeout = 60;
      this._pendingAggregates = {};
      this._isEnabled = true;
      this._intervalId = setInterval(() => this.flush(), this.flushTimeout * 1000);
      if (this._intervalId.unref) {
        this._intervalId.unref();
      }
      this._sessionAttrs = B;
    }
    flush() {
      let A = this.getSessionAggregates();
      if (A.aggregates.length === 0) {
        return;
      }
      this._pendingAggregates = {};
      this._client.sendSession(A);
    }
    getSessionAggregates() {
      let A = Object.keys(this._pendingAggregates).map(Q => {
        return this._pendingAggregates[parseInt(Q)];
      });
      let B = {
        attrs: this._sessionAttrs,
        aggregates: A
      };
      return dzQ.dropUndefinedKeys(B);
    }
    close() {
      clearInterval(this._intervalId);
      this._isEnabled = false;
      this.flush();
    }
    incrementSessionStatusCount() {
      if (!this._isEnabled) {
        return;
      }
      let A = czQ.getCurrentScope();
      let B = A.getRequestSession();
      if (B && B.status) {
        this._incrementSessionStatusCount(B.status, new Date());
        A.setRequestSession(undefined);
      }
    }
    _incrementSessionStatusCount(A, B) {
      let Q = new Date(B).setSeconds(0, 0);
      this._pendingAggregates[Q] = this._pendingAggregates[Q] || {};
      let Z = this._pendingAggregates[Q];
      if (!Z.started) {
        Z.started = new Date(Q).toISOString();
      }
      switch (A) {
        case "errored":
          Z.errored = (Z.errored || 0) + 1;
          return Z.errored;
        case "ok":
          Z.exited = (Z.exited || 0) + 1;
          return Z.exited;
        default:
          Z.crashed = (Z.crashed || 0) + 1;
          return Z.crashed;
      }
    }
  }
  Bd0.SessionFlusher = Ad0;
}