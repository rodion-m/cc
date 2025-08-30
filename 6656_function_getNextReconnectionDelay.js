_getNextReconnectionDelay(A) {
    let B = this._reconnectionOptions.initialReconnectionDelay;
    let Q = this._reconnectionOptions.reconnectionDelayGrowFactor;
    let Z = this._reconnectionOptions.maxReconnectionDelay;
    return Math.min(B * Math.pow(Q, A), Z);
  }