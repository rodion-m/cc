class WnA extends NG {
    constructor(A) {
      super(A);
      this.name = "ClientClosedError";
      this.message = A || "The client is closed";
      this.code = "UND_ERR_CLOSED";
    }
  }