_scheduleReconnection(A, B = 0) {
    var Q;
    let Z = this._reconnectionOptions.maxRetries;
    if (Z > 0 && B >= Z) {
      if ((Q = this.onerror) !== null && Q !== undefined) {
        Q.call(this, new Error(`Maximum reconnection attempts (${Z}) exceeded.`));
      }
      return;
    }
    let G = this._getNextReconnectionDelay(B);
    setTimeout(() => {
      this._startOrAuthSse(A).catch(Y => {
        var I;
        if ((I = this.onerror) !== null && I !== undefined) {
          I.call(this, new Error(`Failed to reconnect SSE stream: ${Y instanceof Error ? Y.message : String(Y)}`));
        }
        this._scheduleReconnection(A, B + 1);
      });
    }, G);
  }