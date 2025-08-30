class BnA extends NG {
    constructor(A) {
      super(A);
      this.name = "InvalidReturnValueError";
      this.message = A || "Invalid Return Value Error";
      this.code = "UND_ERR_INVALID_RETURN_VALUE";
    }
  }