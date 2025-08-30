class AnA extends NG {
    constructor(A) {
      super(A);
      this.name = "InvalidArgumentError";
      this.message = A || "Invalid Argument Error";
      this.code = "UND_ERR_INVALID_ARG";
    }
  }