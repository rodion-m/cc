class GnA extends NG {
    constructor(A) {
      super(A);
      this.name = "RequestContentLengthMismatchError";
      this.message = A || "Request body length does not match content-length header";
      this.code = "UND_ERR_REQ_CONTENT_LENGTH_MISMATCH";
    }
  }