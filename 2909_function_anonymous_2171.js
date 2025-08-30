(Fb7, yvB) => {
  yvB.exports = Rd;
  Rd.CAPTURING_PHASE = 1;
  Rd.AT_TARGET = 2;
  Rd.BUBBLING_PHASE = 3;
  function Rd(A, B) {
    this.type = "";
    this.target = null;
    this.currentTarget = null;
    this.eventPhase = Rd.AT_TARGET;
    this.bubbles = false;
    this.cancelable = false;
    this.isTrusted = false;
    this.defaultPrevented = false;
    this.timeStamp = Date.now();
    this._propagationStopped = false;
    this._immediatePropagationStopped = false;
    this._initialized = true;
    this._dispatching = false;
    if (A) {
      this.type = A;
    }
    if (B) {
      for (var Q in B) {
        this[Q] = B[Q];
      }
    }
  }
  Rd.prototype = Object.create(Object.prototype, {
    constructor: {
      value: Rd
    },
    stopPropagation: {
      value: function A() {
        this._propagationStopped = true;
      }
    },
    stopImmediatePropagation: {
      value: function A() {
        this._propagationStopped = true;
        this._immediatePropagationStopped = true;
      }
    },
    preventDefault: {
      value: function A() {
        if (this.cancelable) {
          this.defaultPrevented = true;
        }
      }
    },
    initEvent: {
      value: function A(B, Q, Z) {
        this._initialized = true;
        if (this._dispatching) {
          return;
        }
        this._propagationStopped = false;
        this._immediatePropagationStopped = false;
        this.defaultPrevented = false;
        this.isTrusted = false;
        this.target = null;
        this.type = B;
        this.bubbles = Q;
        this.cancelable = Z;
      }
    }
  });
}