class ZnA extends NG {
    constructor(A) {
      super(A);
      this.name = "InformationalError";
      this.message = A || "Request information";
      this.code = "UND_ERR_INFO";
    }
  }