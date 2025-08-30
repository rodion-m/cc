class Rz extends Event {
    #A;
    constructor(A, B = {}) {
      if (A === c12) {
        super(arguments[1], arguments[2]);
        RQ.util.markAsUncloneable(this);
        return;
      }
      let Q = "MessageEvent constructor";
      RQ.argumentLengthCheck(arguments, 1, Q);
      A = RQ.converters.DOMString(A, Q, "type");
      B = RQ.converters.MessageEventInit(B, Q, "eventInitDict");
      super(A, B);
      this.#A = B;
      RQ.util.markAsUncloneable(this);
    }
    get data() {
      RQ.brandCheck(this, Rz);
      return this.#A.data;
    }
    get origin() {
      RQ.brandCheck(this, Rz);
      return this.#A.origin;
    }
    get lastEventId() {
      RQ.brandCheck(this, Rz);
      return this.#A.lastEventId;
    }
    get source() {
      RQ.brandCheck(this, Rz);
      return this.#A.source;
    }
    get ports() {
      RQ.brandCheck(this, Rz);
      if (!Object.isFrozen(this.#A.ports)) {
        Object.freeze(this.#A.ports);
      }
      return this.#A.ports;
    }
    initMessageEvent(A, B = false, Q = false, Z = null, G = "", Y = "", I = null, W = []) {
      RQ.brandCheck(this, Rz);
      RQ.argumentLengthCheck(arguments, 1, "MessageEvent.initMessageEvent");
      return new Rz(A, {
        bubbles: B,
        cancelable: Q,
        data: Z,
        origin: G,
        lastEventId: Y,
        source: I,
        ports: W
      });
    }
    static createFastMessageEvent(A, B) {
      let Q = new Rz(c12, A, B);
      Q.#A = B;
      Q.#A.data ??= null;
      Q.#A.origin ??= "";
      Q.#A.lastEventId ??= "";
      Q.#A.source ??= null;
      Q.#A.ports ??= [];
      return Q;
    }
  }