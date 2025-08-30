class eiA extends NG {
    constructor(A, B, Q, Z) {
      super(A);
      this.name = "ResponseStatusCodeError";
      this.message = A || "Response Status Code Error";
      this.code = "UND_ERR_RESPONSE_STATUS_CODE";
      this.body = Z;
      this.status = B;
      this.statusCode = B;
      this.headers = Q;
    }
  }