class zs extends Event {
    #A;
    constructor(A, B = {}) {
      RQ.argumentLengthCheck(arguments, 1, "CloseEvent constructor");
      A = RQ.converters.DOMString(A, "CloseEvent constructor", "type");
      B = RQ.converters.CloseEventInit(B);
      super(A, B);
      this.#A = B;
      RQ.util.markAsUncloneable(this);
    }
    get wasClean() {
      RQ.brandCheck(this, zs);
      return this.#A.wasClean;
    }
    get code() {
      RQ.brandCheck(this, zs);
      return this.#A.code;
    }
    get reason() {
      RQ.brandCheck(this, zs);
      return this.#A.reason;
    }
  }