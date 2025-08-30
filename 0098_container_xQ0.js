class xQ0 {
    [jQ0] = true;
    _state = yQ0;
    _idleTimeout = -1;
    _idleStart = -1;
    _onTimeout;
    _timerArg;
    constructor(A, B, Q) {
      this._onTimeout = A;
      this._idleTimeout = B;
      this._timerArg = Q;
      this.refresh();
    }
    refresh() {
      if (this._state === yQ0) {
        QT.push(this);
      }
      if (!BT || QT.length === 1) {
        tnA();
      }
      this._state = onA;
    }
    clear() {
      this._state = kQ0;
      this._idleStart = -1;
    }
  }