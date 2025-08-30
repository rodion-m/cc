class xk extends Event {
    #A;
    constructor(A, B) {
      RQ.argumentLengthCheck(arguments, 1, "ErrorEvent constructor");
      super(A, B);
      RQ.util.markAsUncloneable(this);
      A = RQ.converters.DOMString(A, "ErrorEvent constructor", "type");
      B = RQ.converters.ErrorEventInit(B ?? {});
      this.#A = B;
    }
    get message() {
      RQ.brandCheck(this, xk);
      return this.#A.message;
    }
    get filename() {
      RQ.brandCheck(this, xk);
      return this.#A.filename;
    }
    get lineno() {
      RQ.brandCheck(this, xk);
      return this.#A.lineno;
    }
    get colno() {
      RQ.brandCheck(this, xk);
      return this.#A.colno;
    }
    get error() {
      RQ.brandCheck(this, xk);
      return this.#A.error;
    }
  }