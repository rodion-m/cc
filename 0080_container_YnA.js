class YnA extends NG {
    constructor(A) {
      super(A);
      this.name = "ResponseContentLengthMismatchError";
      this.message = A || "Response body length does not match content-length header";
      this.code = "UND_ERR_RES_CONTENT_LENGTH_MISMATCH";
    }
  }