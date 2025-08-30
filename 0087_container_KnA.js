class KnA extends NG {
    constructor(A) {
      super(A);
      this.name = "ResponseExceededMaxSizeError";
      this.message = A || "Response content exceeded max size";
      this.code = "UND_ERR_RES_EXCEEDED_MAX_SIZE";
    }
  }