_onclose() {
    var A;
    let B = this._responseHandlers;
    this._responseHandlers = new Map();
    this._progressHandlers.clear();
    this._pendingDebouncedNotifications.clear();
    this._transport = undefined;
    if ((A = this.onclose) !== null && A !== undefined) {
      A.call(this);
    }
    let Q = new qV(wV.ConnectionClosed, "Connection closed");
    for (let Z of B.values()) {
      Z(Q);
    }
  }