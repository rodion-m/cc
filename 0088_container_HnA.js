class HnA extends NG {
    constructor(A, B, {
      headers: Q,
      data: Z
    }) {
      super(A);
      this.name = "RequestRetryError";
      this.message = A || "Request retry error";
      this.code = "UND_ERR_REQ_RETRY";
      this.statusCode = B;
      this.data = Z;
      this.headers = Q;
    }
  }