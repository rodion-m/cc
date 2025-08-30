class tiA extends NG {
    constructor(A) {
      super(A);
      this.name = "BodyTimeoutError";
      this.message = A || "Body Timeout Error";
      this.code = "UND_ERR_BODY_TIMEOUT";
    }
  }