constructor(A, B, Q, Z) {
    super(`${F4.makeMessage(A, B, Q)}`);
    this.status = A;
    this.headers = Z;
    this.requestID = Z?.get("request-id");
    this.error = B;
  }