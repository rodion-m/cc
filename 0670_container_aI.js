class aI extends Error {
  constructor(A, B) {
    super(A);
    this.errorUri = B;
    this.name = this.constructor.name;
  }
  toResponseObject() {
    let A = {
      error: this.errorCode,
      error_description: this.message
    };
    if (this.errorUri) {
      A.error_uri = this.errorUri;
    }
    return A;
  }
  get errorCode() {
    return this.constructor.errorCode;
  }
}