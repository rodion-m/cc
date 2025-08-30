class oiA extends NG {
    constructor(A) {
      super(A);
      this.name = "HeadersOverflowError";
      this.message = A || "Headers Overflow Error";
      this.code = "UND_ERR_HEADERS_OVERFLOW";
    }
  }