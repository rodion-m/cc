class XnA extends NG {
    constructor(A) {
      super(A);
      this.name = "NotSupportedError";
      this.message = A || "Not supported error";
      this.code = "UND_ERR_NOT_SUPPORTED";
    }
  }