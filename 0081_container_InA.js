class InA extends NG {
    constructor(A) {
      super(A);
      this.name = "ClientDestroyedError";
      this.message = A || "The client is destroyed";
      this.code = "UND_ERR_DESTROYED";
    }
  }