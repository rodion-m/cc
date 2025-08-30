class QnA extends UQ0 {
    constructor(A) {
      super(A);
      this.name = "AbortError";
      this.message = A || "Request aborted";
      this.code = "UND_ERR_ABORTED";
    }
  }