(iE8, enA) => {
  var ba = 0;
  var PQ0 = 1000;
  var SQ0 = (PQ0 >> 1) - 1;
  var BT;
  var jQ0 = Symbol("kFastTimer");
  var QT = [];
  var yQ0 = -2;
  var kQ0 = -1;
  var onA = 0;
  var rnA = 1;
  function _Q0() {
    ba += SQ0;
    let A = 0;
    let B = QT.length;
    while (A < B) {
      let Q = QT[A];
      if (Q._state === onA) {
        Q._idleStart = ba - SQ0;
        Q._state = rnA;
      } else if (Q._state === rnA && ba >= Q._idleStart + Q._idleTimeout) {
        Q._state = kQ0;
        Q._idleStart = -1;
        Q._onTimeout(Q._timerArg);
      }
      if (Q._state === kQ0) {
        Q._state = yQ0;
        if (--B !== 0) {
          QT[A] = QT[B];
        }
      } else {
        ++A;
      }
    }
    QT.length = B;
    if (QT.length !== 0) {
      tnA();
    }
  }
  function tnA() {
    if (BT) {
      BT.refresh();
    } else {
      clearTimeout(BT);
      BT = setTimeout(_Q0, SQ0);
      if (BT.unref) {
        BT.unref();
      }
    }
  }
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
  enA.exports = {
    setTimeout(A, B, Q) {
      if (B <= PQ0) {
        return setTimeout(A, B, Q);
      } else {
        return new xQ0(A, B, Q);
      }
    },
    clearTimeout(A) {
      if (A[jQ0]) {
        A.clear();
      } else {
        clearTimeout(A);
      }
    },
    setFastTimeout(A, B, Q) {
      return new xQ0(A, B, Q);
    },
    clearFastTimeout(A) {
      A.clear();
    },
    now() {
      return ba;
    },
    tick(A = 0) {
      ba += A - PQ0 + 1;
      _Q0();
      _Q0();
    },
    reset() {
      ba = 0;
      QT.length = 0;
      clearTimeout(BT);
      BT = null;
    },
    kFastTimer: jQ0
  };
}