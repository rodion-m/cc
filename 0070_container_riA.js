class riA extends NG {
    constructor(A) {
      super(A);
      this.name = "HeadersTimeoutError";
      this.message = A || "Headers Timeout Error";
      this.code = "UND_ERR_HEADERS_TIMEOUT";
    }
  }