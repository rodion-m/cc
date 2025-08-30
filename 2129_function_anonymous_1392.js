(b_8, uR2) => {
  var {
    kForOnEventAttribute: s81,
    kListener: TI0
  } = QP();
  var _R2 = Symbol("kCode");
  var xR2 = Symbol("kData");
  var vR2 = Symbol("kError");
  var bR2 = Symbol("kMessage");
  var fR2 = Symbol("kReason");
  var yo = Symbol("kTarget");
  var hR2 = Symbol("kType");
  var gR2 = Symbol("kWasClean");
  class S_ {
    constructor(A) {
      this[yo] = null;
      this[hR2] = A;
    }
    get target() {
      return this[yo];
    }
    get type() {
      return this[hR2];
    }
  }
  Object.defineProperty(S_.prototype, "target", {
    enumerable: true
  });
  Object.defineProperty(S_.prototype, "type", {
    enumerable: true
  });
  class ko extends S_ {
    constructor(A, B = {}) {
      super(A);
      this[_R2] = B.code === undefined ? 0 : B.code;
      this[fR2] = B.reason === undefined ? "" : B.reason;
      this[gR2] = B.wasClean === undefined ? false : B.wasClean;
    }
    get code() {
      return this[_R2];
    }
    get reason() {
      return this[fR2];
    }
    get wasClean() {
      return this[gR2];
    }
  }
  Object.defineProperty(ko.prototype, "code", {
    enumerable: true
  });
  Object.defineProperty(ko.prototype, "reason", {
    enumerable: true
  });
  Object.defineProperty(ko.prototype, "wasClean", {
    enumerable: true
  });
  class r81 extends S_ {
    constructor(A, B = {}) {
      super(A);
      this[vR2] = B.error === undefined ? null : B.error;
      this[bR2] = B.message === undefined ? "" : B.message;
    }
    get error() {
      return this[vR2];
    }
    get message() {
      return this[bR2];
    }
  }
  Object.defineProperty(r81.prototype, "error", {
    enumerable: true
  });
  Object.defineProperty(r81.prototype, "message", {
    enumerable: true
  });
  class YR1 extends S_ {
    constructor(A, B = {}) {
      super(A);
      this[xR2] = B.data === undefined ? null : B.data;
    }
    get data() {
      return this[xR2];
    }
  }
  Object.defineProperty(YR1.prototype, "data", {
    enumerable: true
  });
  var De4 = {
    addEventListener(A, B, Q = {}) {
      for (let G of this.listeners(A)) {
        if (!Q[s81] && G[TI0] === B && !G[s81]) {
          return;
        }
      }
      let Z;
      if (A === "message") {
        Z = function G(Y, I) {
          let W = new YR1("message", {
            data: I ? Y : Y.toString()
          });
          W[yo] = this;
          GR1(B, this, W);
        };
      } else if (A === "close") {
        Z = function G(Y, I) {
          let W = new ko("close", {
            code: Y,
            reason: I.toString(),
            wasClean: this._closeFrameReceived && this._closeFrameSent
          });
          W[yo] = this;
          GR1(B, this, W);
        };
      } else if (A === "error") {
        Z = function G(Y) {
          let I = new r81("error", {
            error: Y,
            message: Y.message
          });
          I[yo] = this;
          GR1(B, this, I);
        };
      } else if (A === "open") {
        Z = function G() {
          let Y = new S_("open");
          Y[yo] = this;
          GR1(B, this, Y);
        };
      } else {
        return;
      }
      Z[s81] = !!Q[s81];
      Z[TI0] = B;
      if (Q.once) {
        this.once(A, Z);
      } else {
        this.on(A, Z);
      }
    },
    removeEventListener(A, B) {
      for (let Q of this.listeners(A)) {
        if (Q[TI0] === B && !Q[s81]) {
          this.removeListener(A, Q);
          break;
        }
      }
    }
  };
  uR2.exports = {
    CloseEvent: ko,
    ErrorEvent: r81,
    Event: S_,
    EventTarget: De4,
    MessageEvent: YR1
  };
  function GR1(A, B, Q) {
    if (typeof A === "object" && A.handleEvent) {
      A.handleEvent.call(A, Q);
    } else {
      A.call(B, Q);
    }
  }
}