class znA extends NG {
    constructor(A, B, {
      headers: Q,
      data: Z
    }) {
      super(A);
      this.name = "ResponseError";
      this.message = A || "Response error";
      this.code = "UND_ERR_RESPONSE";
      this.statusCode = B;
      this.data = Z;
      this.headers = Q;
    }
  }